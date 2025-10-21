import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser, users,
  InsertChatbot, chatbots,
  InsertConversation, conversations,
  InsertMessage, messages,
  InsertAnalysisJob, analysisJobs,
  InsertGeneratedContent, generatedContent,
  InsertWorkflow, workflows,
  InsertWorkflowExecution, workflowExecutions
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.id) {
    throw new Error("User ID is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      id: user.id,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role === undefined) {
      if (user.id === ENV.ownerId) {
        user.role = 'admin';
        values.role = 'admin';
        updateSet.role = 'admin';
      }
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUser(id: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Chatbot queries
export async function createChatbot(chatbot: InsertChatbot) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const chatbotWithId = { ...chatbot, id };
  await db.insert(chatbots).values(chatbotWithId);
  return chatbotWithId;
}

export async function getChatbots(userId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(chatbots).where(eq(chatbots.userId, userId));
}

// Conversation queries
export async function createConversation(conversation: InsertConversation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const conversationWithId = { ...conversation, id };
  await db.insert(conversations).values(conversationWithId);
  return conversationWithId;
}

export async function getConversations(chatbotId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(conversations).where(eq(conversations.chatbotId, chatbotId));
}

// Message queries
export async function addMessage(message: InsertMessage) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const messageWithId = { ...message, id };
  await db.insert(messages).values(messageWithId);
  return messageWithId;
}

export async function getMessages(conversationId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(messages).where(eq(messages.conversationId, conversationId));
}

// Analysis job queries
export async function createAnalysisJob(job: InsertAnalysisJob) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const jobWithId = { ...job, id };
  await db.insert(analysisJobs).values(jobWithId);
  return jobWithId;
}

export async function getAnalysisJobs(userId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(analysisJobs).where(eq(analysisJobs.userId, userId));
}

// Generated content queries
export async function createGeneratedContent(content: InsertGeneratedContent) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const contentWithId = { ...content, id };
  await db.insert(generatedContent).values(contentWithId);
  return contentWithId;
}

export async function getGeneratedContent(userId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(generatedContent).where(eq(generatedContent.userId, userId));
}

// Workflow queries
export async function createWorkflow(workflow: InsertWorkflow) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const workflowWithId = { ...workflow, id };
  await db.insert(workflows).values(workflowWithId);
  return workflowWithId;
}

export async function getWorkflows(userId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(workflows).where(eq(workflows.userId, userId));
}

// Workflow execution queries
export async function createWorkflowExecution(execution: InsertWorkflowExecution) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const id = crypto.randomUUID();
  const executionWithId = { ...execution, id };
  await db.insert(workflowExecutions).values(executionWithId);
  return executionWithId;
}

export async function getWorkflowExecutions(workflowId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(workflowExecutions).where(eq(workflowExecutions.workflowId, workflowId));
}

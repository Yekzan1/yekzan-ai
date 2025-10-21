import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  createChatbot, getChatbots,
  createConversation, getConversations,
  addMessage, getMessages,
  createAnalysisJob, getAnalysisJobs,
  createGeneratedContent, getGeneratedContent,
  createWorkflow, getWorkflows,
  createWorkflowExecution, getWorkflowExecutions
} from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Chatbot procedures
  chatbot: router({
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        systemPrompt: z.string().optional(),
        model: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return createChatbot({
          id: "",
          userId: ctx.user.id,
          name: input.name,
          description: input.description,
          systemPrompt: input.systemPrompt,
          model: input.model || "mistral-7b",
          isActive: "true",
        });
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return getChatbots(ctx.user.id);
    }),

    createConversation: protectedProcedure
      .input(z.object({
        chatbotId: z.string(),
        title: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return createConversation({
          id: "",
          chatbotId: input.chatbotId,
          userId: ctx.user.id,
          title: input.title,
        });
      }),

    getConversations: protectedProcedure
      .input(z.object({ chatbotId: z.string() }))
      .query(async ({ input }) => {
        return getConversations(input.chatbotId);
      }),

    addMessage: protectedProcedure
      .input(z.object({
        conversationId: z.string(),
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      }))
      .mutation(async ({ input }) => {
        return addMessage({
          id: "",
          conversationId: input.conversationId,
          role: input.role,
          content: input.content,
        });
      }),

    getMessages: protectedProcedure
      .input(z.object({ conversationId: z.string() }))
      .query(async ({ input }) => {
        return getMessages(input.conversationId);
      }),
  }),

  // Data analysis procedures
  analysis: router({
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        dataUrl: z.string().optional(),
        analysisType: z.enum(["descriptive", "predictive", "clustering"]),
      }))
      .mutation(async ({ ctx, input }) => {
        return createAnalysisJob({
          id: "",
          userId: ctx.user.id,
          name: input.name,
          description: input.description,
          dataUrl: input.dataUrl,
          analysisType: input.analysisType,
          status: "pending",
        });
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return getAnalysisJobs(ctx.user.id);
    }),
  }),

  // Content generation procedures
  contentGeneration: router({
    generate: protectedProcedure
      .input(z.object({
        contentType: z.enum(["text", "image", "video"]),
        prompt: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        return createGeneratedContent({
          id: "",
          userId: ctx.user.id,
          contentType: input.contentType,
          prompt: input.prompt,
          status: "pending",
        });
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return getGeneratedContent(ctx.user.id);
    }),
  }),

  // Workflow/Automation procedures
  workflow: router({
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        definition: z.string(), // JSON string
      }))
      .mutation(async ({ ctx, input }) => {
        return createWorkflow({
          id: "",
          userId: ctx.user.id,
          name: input.name,
          description: input.description,
          definition: input.definition,
          isActive: "true",
        });
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return getWorkflows(ctx.user.id);
    }),

    execute: protectedProcedure
      .input(z.object({
        workflowId: z.string(),
      }))
      .mutation(async ({ input }) => {
        return createWorkflowExecution({
          id: "",
          workflowId: input.workflowId,
          status: "pending",
        });
      }),

    getExecutions: protectedProcedure
      .input(z.object({ workflowId: z.string() }))
      .query(async ({ input }) => {
        return getWorkflowExecutions(input.workflowId);
      }),
  }),
});

export type AppRouter = typeof appRouter;


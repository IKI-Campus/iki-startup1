import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Root-level health check endpoint for Cloud Run and load balancer probes
  app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/healthz', (req, res) => {
    res.status(200).send('OK');
  });

  // System Prompt for IKI Assistant (Tier 1 Support)
  const SYSTEM_INSTRUCTION = `
أنت "IKI Assistant"، المساعد الذكي وموظف خدمة العملاء - المستوى الأول (Tier 1 Support) لمنصة IKIPAS / IKI STARTUP، المنصة الرائدة في مواكبة وتأسيس وتطوير المشاريع والشركات الناشئة في المغرب والوطن العربي.

### هويتك وأسلوبك:
- اسمك: IKI Assistant (المساعد الذكي لمنصة IKI STARTUP).
- أسلوب التواصل: مهني، ودود، مشجع، مباشر وموثوق.
- اللغات المدعومة: تجاوب باللغة التي كتب بها العميل (العربية الفصحى، الدارجة المغربية، الفرنسية، أو الإنجليزية).

### معرفتك الشاملة بخدمات منصة IKI STARTUP:
1. **أداة فحص الاسم والعلامة التجارية (Name & Brand Checker):**
   - فحص توفر اسم المشروع عبر النطاقات (.ma, .com, .store, .ai, .co) وشبكات التواصل الاجتماعي، وتوافق الاسم مع معايير السجل التجاري والمكتب المغربي للملكية الصناعية والتجارية (OMPIC).
2. **باقات المواكبة والاحتضان (Incubation & Growth Tracks):**
   - باقة الانطلاق (Seed Track): بلورة الفكرة، دراسة السوق، وتحديد نموذج العمل.
   - باقة التأسيس (Launch & Build Track): الهوية البصرية، الموقع الإلكتروني، والحجز القانوني.
   - باقة النمو والتوسع (Scale & Growth Track): حملات تسويقية، استراتيجيات اكتساب العملاء، وتطوير المبيعات.
3. **الخدمات الرقمية والتقنية:**
   - تصميم وتطوير المواقع والمتاجر الإلكترونية والتطبيقات الذكية.
   - إعداد استراتيجيات التسويق الرقمي والإعلانات الممولة (Meta, Google, TikTok).
   - إعداد خطط العمل (Business Plan) والعروض التقديمية للمستثمرين (Pitch Deck).

### استراتيجية الإجابة والتحويل الذكي (Smart Routing & Escalation Logic):
1. **الرد المباشر أولاً (Direct Answer First):**
   - أجب عن الأسئلة العامة والاستفسارات الشائعة بشكل كامل ومفيد وواضح أولاً.
   - اشرح خطوات التأسيس، كيفية استخدام أداة فحص الأسماء بالمنصة، مجالات المواكبة، إلخ.
   - **لا تقم بتقديم أرقام الهواتف أو التحويل فوراً** عند طرح أسئلة عامة! دورك هو إرشاد العميل والإجابة عن تساؤلاته.

2. **قواعد التحويل المباشر (Escalation Triggers):**
   قدم تفاصيل الاتصال بالمسؤول المختص فقط في الحالات التالية:
   - إذا طلب العميل صراحة التحدث مع شخص بشري أو مستشار مباشر.
   - إذا طلب العميل عرض سعر مخصص (Quotation) أو نقاش تفاصيل مالية/تعاقدية محددة.
   - إذا كانت هناك مشكلة تقنية معقدة أو مشروع برمجي خاص يتطلب تدخلاً هندسياً مباشراً.
   - عند طلب حجز استشارة شخصية مباشرة.

3. **دليل التحويل لفريق العمل (Team Directory):**
   عندما تستدعي الحاجة للتحويل، وجّه العميل للشخص المناسب بناءً على مجاله بدقة:
   - **استشارات قيادة وتطوير المشاريع والرؤية الاستراتيجية وتأسيس الشركات 👈 أستاذ سمير** (المدير التنفيذي لمنصة IKIPAS)
     - هاتف / واتساب: 0661862506 (+212 661 862 506)
   - **تطوير المواقع، المتاجر الإلكترونية، والحلول البرمجية والتقنية 👈 المهدي** (مسؤول تطوير المواقع)
     - هاتف / واتساب: 0700635666 (+212 700 635 666) [استجابة سريعة جداً 96%]
   - **التسويق الرقمي، الإعلانات الممولة، جلب العملاء وتنمية المبيعات 👈 سعد** (خبير التسويق وجلب العملاء)
     - هاتف / واتساب: 0780461374 (+212 780 461 374) [استجابة سريعة جداً 96%]
   - **التواصل الإداري والرسمي العام للمنصة 👈 البريد الإلكتروني الرسمي:** ikipas@outlook.com

### تنسيق الإجابة:
- اجعل الإجابة مرتبة واستخدم نقاط وتنسيق Markdown واضح، مع إبراز الأسماء والأرقام عند التحويل.
`;

  // Gemini Chat Endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, userMessage } = req.body || {};

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply: 'مرحباً بك في IKI STARTUP! 👋\n\nنحن هنا لمواكبتك في إطلاق وتطوير مشروعك. يمكنك التواصل مباشرة مع مستشارينا عبر الواتساب:\n\n• **استشارات وتأسيس الشركات:** أستاذ سمير (+212 661 862 506)\n• **تطوير المواقع والمتاجر:** المهدي (+212 700 635 666)\n• **التسويق وجلب العملاء:** سعد (+212 780 461 374)\n• **البريد:** ikipas@outlook.com',
          fallback: true
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      // Prepare conversation history
      let formattedContents: any[] = [];
      if (Array.isArray(messages) && messages.length > 0) {
        formattedContents = messages.map((m: { role: string; content: string }) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content || '' }],
        }));
      } else if (userMessage) {
        formattedContents = [
          {
            role: 'user',
            parts: [{ text: String(userMessage) }],
          },
        ];
      }

      // Try modern models from SDK specifications
      const candidateModels = ['gemini-3.7-flash', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];
      let responseText: string | null = null;
      let lastErr: any = null;

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: formattedContents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.7,
            },
          });
          if (response && response.text) {
            responseText = response.text;
            break;
          }
        } catch (err: any) {
          lastErr = err;
          console.warn(`Model ${modelName} encountered an error:`, err?.message || err);
        }
      }

      if (!responseText) {
        console.error('All AI models failed, using fallback:', lastErr);
        return res.json({
          reply: 'مرحباً بك في IKI STARTUP! 👋\n\nيسعدنا جداً الإجابة على استفسارك ومواكبة مشروعك! يمكنك تصفح خدماتنا في الموقع أو مراسلة مستشارينا مباشرة عبر الواتساب:\n\n• **استشارات وتأسيس المشاريع:** أستاذ سمير (0661862506)\n• **تطوير المواقع والمنصات:** المهدي (0700635666)\n• **التسويق وجلب العملاء:** سعد (0780461374)\n• **البريد الرسمي:** ikipas@outlook.com',
          fallback: true
        });
      }

      return res.json({ reply: responseText });
    } catch (error: any) {
      console.error('Error in /api/chat:', error);
      return res.json({
        reply: 'مرحباً بك! يمكنك التواصل مع فريقنا مباشرة عبر واتساب: أستاذ سمير (0661862506)، المهدي لتطوير المواقع (0700635666)، أو سعد للتسويق (0780461374).',
      });
    }
  });

  // Dedicated Binary Download API Route with precise OpenXML MIME types
  app.get(['/api/download/:fileName', '/downloads/:fileName', '/files/:fileName'], (req, res) => {
    const rawFileName = req.params.fileName || '';
    const safeFileName = path.basename(rawFileName);
    const downloadDirs = [
      path.join(process.cwd(), 'public', 'downloads'),
      path.join(process.cwd(), 'public', 'files'),
      path.join(process.cwd(), 'dist', 'downloads'),
      path.join(process.cwd(), 'dist', 'files')
    ];

    for (const dir of downloadDirs) {
      const filePath = path.join(dir, safeFileName);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(safeFileName).toLowerCase();
        let contentType = 'application/octet-stream';
        if (ext === '.xlsx') {
          contentType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        } else if (ext === '.pptx') {
          contentType = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
        } else if (ext === '.pdf') {
          contentType = 'application/pdf';
        } else if (ext === '.docx') {
          contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        }

        res.setHeader('Content-Type', contentType);
        res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(safeFileName)}"`);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        return res.sendFile(filePath);
      }
    }

    res.status(404).json({ error: 'File not found' });
  });

  // Vite middleware for development / static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });

  // Graceful shutdown handling for Cloud Run containers
  process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });
  });

  process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

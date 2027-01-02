import { coreLocales } from './core.mjs';
import { extraLocales } from './extra.mjs';

export const homePaths = { en: '/', ru: '/ru/', es: '/es/', zh: '/zh/' };
// Exact excerpts checked against the authors' received LinkedIn recommendations
// on 2026-10-12; expanded excerpts and relationships rechecked signed-in on
// 2026-11-13. Dates belong to the recommendations, not to current job titles.
export const recommendations = [
  { name: 'Oleg Nozhichkin', date: '2024-12-10', quote: 'When shifting priorities and tight timelines might derail a project, Timothy is already anticipating scenarios, orchestrating globally distributed teams…' },
  { name: 'Mark Beseliya', date: '2024-12-08', quote: 'Under his leadership, we built a high-performing team entirely from scratch and delivered innovative solutions on tight deadlines.' },
];
// E3: one constant for the Telegram channel link (swap for per-site invite links later).
export const telegramChannelUrl = 'https://t.me/timothy_ivaikin_ru';
export const recommendationSource = 'https://www.linkedin.com/in/timothyivaikin/details/recommendations/?detailScreenTabIndex=0';
const additions = {
  en: {
    hero: 'Business. People. Systems that work.',
    title: 'Timothy Ivaikin — entrepreneur, founder & author',
    description: 'Timothy Ivaikin — entrepreneur, founder and author. Business needs, economics and processes, connected with the team and technology to deliver.',
    intro: 'I help define what a business needs, work through the economics and processes, and bring the team and technology together to deliver. We start with one useful result that can be accepted and put to work.',
    aboutLabel: 'More about me', profileLabel: 'Public profiles',
    proofEyebrow: 'Working together', proofTitle: 'In colleagues’ words.',
    proofNote: 'Excerpts from professional recommendations.', proofOriginal: 'Original in English',
    proofLink: 'Read the recommendations on LinkedIn', proofAccess: 'LinkedIn may require sign-in.',
    copyBrief: 'Copy project brief', copySuccess: 'Copied. Paste it into your message and fill it in.', copyError: 'Select and copy the text below.',
    briefTitle: 'A brief for email or Telegram', briefNote: 'A few lines are enough. Leave anything you do not know yet open.',
    projectBrief: ['Business and your role', 'What is blocked, and why it matters now', 'The result you need, and who it is for', 'Current stage', 'Target date, if any', 'Budget range, if known', 'Who decides and accepts the result'],
    intents: ['A project', 'A partnership', 'An interview or event'],
    partnershipLink: 'Explore referral, delivery and technology partnerships with Edge',
    channelNote: 'Notes on data, integrations and acceptance of IT projects:', channelLink: 'Telegram channel (in Russian)',
    intentSubjects: ['Project discussion', 'Partnership proposal', 'Interview or event invitation'],
    intentBodies: ['What needs to work:\nWho it is for:\nCurrent stage:\n', 'The opportunity:\nThe people involved:\nWhat we could do together:\n', 'Topic:\nAudience:\nFormat and proposed dates:\n'],
    socialAlt: 'Timothy Ivaikin — entrepreneur, founder and author',
    heroOffer: {
      id: 'en-turnaround-diagnostic-5k-15k',
      eyebrow: 'Fixed-scope entry · 10 business days',
      title: 'Executive AI & Architecture Turnaround Diagnostic',
      price: '$5,000–$15,000 prepaid',
      detail: 'Unblock stalled platforms, multi-vendor delivery, or AI-agent pipelines. Includes architecture audit, bottleneck map, and a 30–60 day shipping plan.',
      cta: 'Request a diagnostic slot',
    },
  },
  ru: {
    hero: 'Бизнес. Люди. Работающие системы.',
    title: 'Тимофей Ивайкин — предприниматель, основатель и автор',
    description: 'Тимофей Ивайкин — предприниматель, основатель и автор. Потребность бизнеса, экономика и процессы, команда и технологии для реализации.',
    intro: 'Помогаю определить потребность бизнеса, разобраться в экономике и процессах, собрать команду и технологии для реализации. Начинаем с одного результата, который можно принять и использовать.',
    aboutLabel: 'Подробнее обо мне', profileLabel: 'Публичные профили',
    proofEyebrow: 'Совместная работа', proofTitle: 'Словами коллег.',
    proofNote: 'Переводы фрагментов профессиональных рекомендаций.', proofOriginal: 'Оригинал на английском',
    proofLink: 'Читать рекомендации в LinkedIn', proofAccess: 'LinkedIn может потребовать вход.',
    copyBrief: 'Скопировать бриф', copySuccess: 'Скопировано. Вставьте в сообщение и заполните.', copyError: 'Выделите и скопируйте текст ниже.',
    briefTitle: 'Бриф для письма или Telegram', briefNote: 'Достаточно нескольких строк. Если что-то пока неизвестно — так и напишите.',
    projectBrief: ['Компания и ваша роль', 'Что мешает и почему это важно сейчас', 'Нужный результат и для кого он', 'Текущий этап', 'Желаемый срок, если есть', 'Диапазон бюджета, если известен', 'Кто принимает решение и результат работы'],
    intents: ['Проект', 'Партнёрство', 'Интервью или выступление'],
    partnershipLink: 'Партнёрство с Edge: рекомендации, совместная поставка и технологии',
    channelNote: 'Заметки о данных, интеграциях и приемке IT-проектов:', channelLink: 'Telegram-канал',
    intentSubjects: ['Обсуждение проекта', 'Предложение о партнёрстве', 'Приглашение на интервью или выступление'],
    intentBodies: ['Что должно заработать:\nДля кого:\nТекущий этап:\n', 'Возможность:\nУчастники:\nЧто можем сделать вместе:\n', 'Тема:\nАудитория:\nФормат и предполагаемые даты:\n'],
    socialAlt: 'Тимофей Ивайкин — предприниматель, основатель и автор',
    heroOffer: {
      id: 'ru-express-audit-300-500k',
      eyebrow: 'Быстрый старт · 10 рабочих дней',
      title: 'Экспресс-аудит и разблокировка ИТ/ИИ-контура',
      price: '300–500 тыс. ₽ (предоплата)',
      detail: 'Разбор застрявших CRM, порталов, интеграций и ИИ-агентов. Карта потерь в рублях, аудит подрядчиков и план запуска за 30–60 дней.',
      cta: 'Забронировать слот аудита',
    },
  },
  es: {
    hero: 'Negocio. Personas. Sistemas que funcionan.',
    title: 'Timothy Ivaikin — emprendedor, fundador y autor',
    description: 'Timothy Ivaikin — emprendedor, fundador y autor. Necesidades del negocio, economía y procesos, con el equipo y la tecnología para llevarlos a la práctica.',
    intro: 'Ayudo a definir las necesidades del negocio, analizar su economía y sus procesos, y reunir al equipo y la tecnología para llevarlos a la práctica. Empezamos por un resultado útil que se pueda aceptar y utilizar.',
    aboutLabel: 'Más sobre mí', profileLabel: 'Perfiles públicos',
    proofEyebrow: 'Trabajo en equipo', proofTitle: 'En palabras de colegas.',
    proofNote: 'Traducciones de extractos de recomendaciones profesionales.', proofOriginal: 'Original en inglés',
    proofLink: 'Leer las recomendaciones en LinkedIn', proofAccess: 'LinkedIn puede requerir iniciar sesión.',
    copyBrief: 'Copiar resumen del proyecto', copySuccess: 'Copiado. Pégalo en tu mensaje y complétalo.', copyError: 'Selecciona y copia el texto de abajo.',
    briefTitle: 'Resumen para correo o Telegram', briefNote: 'Bastan unas líneas. Puedes dejar abierto lo que todavía no sepas.',
    projectBrief: ['Empresa y tu función', 'Qué está bloqueado y por qué importa ahora', 'El resultado que necesitas y para quién', 'Situación actual', 'Fecha deseada, si existe', 'Rango de presupuesto, si se conoce', 'Quién decide y acepta el resultado'],
    intents: ['Un proyecto', 'Una colaboración', 'Una entrevista o evento'],
    partnershipLink: 'Colaboraciones con Edge: referencias, ejecución y tecnología (en inglés)',
    intentSubjects: ['Hablemos de un proyecto', 'Propuesta de colaboración', 'Invitación a una entrevista o evento'],
    intentBodies: ['Qué debe funcionar:\nPara quién:\nSituación actual:\n', 'La oportunidad:\nPersonas involucradas:\nQué podemos hacer juntos:\n', 'Tema:\nPúblico:\nFormato y fechas propuestas:\n'],
    socialAlt: 'Timothy Ivaikin — emprendedor, fundador y autor',
    heroOffer: {
      id: 'es-turnaround-diagnostic-5k-15k',
      eyebrow: 'Entrada de alcance fijo · 10 días hábiles',
      title: 'Diagnóstico Ejecutivo de Arquitectura e IA',
      price: '$5,000–$15,000 prepago',
      detail: 'Desbloquea plataformas detenidas o automatización con IA. Mapa de cuellos de botella y plan de entrega en 30–60 días.',
      cta: 'Solicitar diagnóstico',
    },
  },
  zh: {
    hero: '业务。团队。切实运转的系统。',
    title: 'Timothy Ivaikin — 企业家、创始人、作者',
    description: 'Timothy Ivaikin 是企业家、创始人和作者。他梳理业务需求、经济可行性和流程，并组织团队与技术落地。',
    intro: '我帮助明确业务需求、梳理经济可行性与流程，并组织团队和技术推动落地。先从一个可验收、可实际使用的成果开始。',
    aboutLabel: '进一步了解我', profileLabel: '公开个人资料',
    proofEyebrow: '合作经历', proofTitle: '同事的评价。',
    proofNote: '专业推荐摘录的中文翻译。', proofOriginal: '英文原文',
    proofLink: '在 LinkedIn 阅读推荐', proofAccess: 'LinkedIn 可能需要登录。',
    copyBrief: '复制项目说明', copySuccess: '已复制。请粘贴到消息中并填写。', copyError: '请选择并复制下方文字。',
    briefTitle: '用于邮件或 Telegram 的项目说明', briefNote: '简述几句即可。尚不确定的内容可以注明。',
    projectBrief: ['公司与您的职责', '目前的障碍，以及为什么现在需要解决', '所需结果及其目标用户', '目前阶段', '期望日期（如有）', '预算范围（如已知）', '谁负责决策及验收'],
    intents: ['项目', '合作', '采访或活动'],
    partnershipLink: '了解 Edge 的业务引荐、交付与技术合作（英文）',
    intentSubjects: ['项目讨论', '合作提议', '采访或活动邀请'],
    intentBodies: ['需要实现什么：\n面向哪些用户：\n目前阶段：\n', '合作机会：\n参与人员：\n我们可以共同做什么：\n', '主题：\n受众：\n形式与建议日期：\n'],
    socialAlt: 'Timothy Ivaikin — 企业家、创始人、作者',
    heroOffer: {
      id: 'zh-turnaround-diagnostic-5k-15k',
      eyebrow: '固定范围启动 · 10 个工作日',
      title: '企业级 AI 与系统架构诊断冲刺',
      price: '$5,000–$15,000 预付',
      detail: '打通停滞的平台交付、跨团队系统集成与 AI 智能体落地，输出瓶颈诊断图与 30–60 天可执行交付路线图。',
      cta: '预约诊断名额',
    },
  },
};

export const homeLocales = Object.fromEntries(Object.entries({ ...coreLocales, ...extraLocales }).map(([lang, copy]) => [lang, {
  ...copy, ...additions[lang], aboutPath: copy.path, path: homePaths[lang],
  intentBodies: [additions[lang].projectBrief.map(label => `${label}:`).join('\n') + '\n', ...additions[lang].intentBodies.slice(1)],
}]));

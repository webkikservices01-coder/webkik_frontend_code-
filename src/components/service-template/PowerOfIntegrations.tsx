import { CreditCard, Bot, MessageSquare } from "lucide-react";

const INTEGRATIONS = [
  {
    icon: CreditCard,
    iconColor: "text-indigo-500",
    iconBg: "bg-indigo-50 dark:bg-indigo-500/10",
    title: "Payments",
    description: "Secure, reliable payment collection with automatic reconciliation, refunds, webhooks, and multi-currency support.",
    tags: ["Stripe", "Razorpay", "Paypal"],
  },
  {
    icon: Bot,
    iconColor: "text-green-500",
    iconBg: "bg-green-50 dark:bg-green-500/10",
    title: "AI Intelligence",
    description: "Embed smart automation directly in your product — AI chat, content generation, semantic search, and more.",
    tags: ["Open AI", "Claude AI", "Gemini"],
  },
  {
    icon: MessageSquare,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50 dark:bg-blue-500/10",
    title: "Communications",
    description: "Transactional emails, SMS alerts, push notifications, and workflow automation to keep users engaged.",
    tags: ["Twilio", "SendGrid", "Resend"],
  },
];

export default function PowerOfIntegrations() {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Integrations
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#EA0B60] mt-2 mb-4">Power of Integrations</h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            We don&apos;t just build websites — we build connected systems. Your site will integrate seamlessly with the tools that power your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INTEGRATIONS.map((item) => (
            <div
              key={item.title}
              className="border-2 border-neutral-200 dark:border-neutral-800 rounded-xl p-6 bg-white dark:bg-neutral-950"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${item.iconBg}`}>
                <item.icon className={`w-6 h-6 ${item.iconColor}`} strokeWidth={1.75} />
              </div>
              <h3 className="font-bold text-neutral-900 dark:text-neutral-100 mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3">{item.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded bg-gradient-to-r from-[#EA0B60] to-purple-600 text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

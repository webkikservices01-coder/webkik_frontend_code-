import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";

const HomePage = lazy(() => import("./app/page"));
const AboutUsPage = lazy(() => import("./app/about-us/page"));
const BrandingPage = lazy(() => import("./app/branding/page"));
const CareerPage = lazy(() => import("./app/career-page/page"));
const CompanyProfilePage = lazy(() => import("./app/companyprofile/page"));
const ContactPage = lazy(() => import("./app/contact/page"));
const CreativeMotionGraphicPage = lazy(() => import("./app/creative-motion-graphic/page"));
const FullStackDevelopmentPage = lazy(() => import("./app/full-stack-development/page"));
const HybridAppDevelopmentPage = lazy(() => import("./app/hybrid-app-development/page"));
const LandingPageDevelopmentPage = lazy(() => import("./app/landing-page-development/page"));
const LogoDesignPage = lazy(() => import("./app/logo-design/page"));
const MobileAppDevelopmentPage = lazy(() => import("./app/mobile-app-development/page"));
const MobileDevelopmentPage = lazy(() => import("./app/mobile-development/page"));
const NativeAppDevelopmentPage = lazy(() => import("./app/native-app-development/page"));
const PerformanceMarketingPage = lazy(() => import("./app/performance-marketing/page"));
const PrivacyPolicyPage = lazy(() => import("./app/privacy-policy/page"));
const ProjectsPage = lazy(() => import("./app/projects/page"));
const SeoPage = lazy(() => import("./app/seo/page"));
const SocialMediaMarketingPage = lazy(() => import("./app/social-media-marketing/page"));
const TermsAndConditionsPage = lazy(() => import("./app/t&c/page"));
const UiUxDesignPage = lazy(() => import("./app/ui-ux-design/page"));
const WebDevelopmentPage = lazy(() => import("./app/web-development/page"));
const WebMobileDesignPage = lazy(() => import("./app/web-mobile-design/page"));
const AiChatbotDevelopmentPage = lazy(() => import("./app/ai-chatbot-development/page"));
const AiWebsiteSolutionsPage = lazy(() => import("./app/ai-website-solutions/page"));
const AiAgentDevelopmentPage = lazy(() => import("./app/ai-agent-development/page"));
const AiVideoGenerationPage = lazy(() => import("./app/ai-video-generation/page"));
const AiVideoIllustrationsPage = lazy(() => import("./app/ai-video-illustrations/page"));
const BlogsListPage = lazy(() => import("./app/blogs/page"));
const BlogDetailPage = lazy(() => import("./app/blogs/[id]/page"));

function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-mono">
      404 — Page Not Found
    </div>
  );
}

function PageFallback() {
  return <div className="h-screen bg-white dark:bg-neutral-950" />;
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/branding" element={<BrandingPage />} />
          <Route path="/career-page" element={<CareerPage />} />
          <Route path="/companyprofile" element={<CompanyProfilePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/creative-motion-graphic" element={<CreativeMotionGraphicPage />} />
          <Route path="/full-stack-development" element={<FullStackDevelopmentPage />} />
          <Route path="/hybrid-app-development" element={<HybridAppDevelopmentPage />} />
          <Route path="/landing-page-development" element={<LandingPageDevelopmentPage />} />
          <Route path="/logo-design" element={<LogoDesignPage />} />
          <Route path="/mobile-app-development" element={<MobileAppDevelopmentPage />} />
          <Route path="/mobile-development" element={<MobileDevelopmentPage />} />
          <Route path="/native-app-development" element={<NativeAppDevelopmentPage />} />
          <Route path="/performance-marketing" element={<PerformanceMarketingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/seo" element={<SeoPage />} />
          <Route path="/social-media-marketing" element={<SocialMediaMarketingPage />} />
          <Route path="/t&c" element={<TermsAndConditionsPage />} />
          <Route path="/ui-ux-design" element={<UiUxDesignPage />} />
          <Route path="/web-development" element={<WebDevelopmentPage />} />
          <Route path="/web-mobile-design" element={<WebMobileDesignPage />} />
          <Route path="/ai-chatbot-development" element={<AiChatbotDevelopmentPage />} />
          <Route path="/ai-website-solutions" element={<AiWebsiteSolutionsPage />} />
          <Route path="/ai-agent-development" element={<AiAgentDevelopmentPage />} />
          <Route path="/ai-video-generation" element={<AiVideoGenerationPage />} />
          <Route path="/ai-video-illustrations" element={<AiVideoIllustrationsPage />} />
          <Route path="/blogs" element={<BlogsListPage />} />
          <Route path="/blogs/:id" element={<BlogDetailPage />} />
          <Route path="/awards" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

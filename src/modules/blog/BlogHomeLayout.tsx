import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { BlogHeroSection } from "@/modules/blog/home/sections/BlogHeroSection";
import { AllBlogsSection } from "@/modules/blog/home/sections/AllBlogsSection";

export function BlogHomeLayout() {
  return (
    <ErrorBoundary>
      <div className="blog-home min-h-screen text-foreground">
        <BlogHeroSection />
        <AllBlogsSection />
      </div>
    </ErrorBoundary>
  );
}

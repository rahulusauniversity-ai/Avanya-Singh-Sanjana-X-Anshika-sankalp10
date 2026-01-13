import {
  ArrowRight,
  Calendar,
  User,
  Clock,
  ChevronRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { SEO } from "../components/SEO";

import relaxedWomanImg from "@assets/generated_images/relaxed_happy_woman.png";
import motherDaughterImg from "@assets/generated_images/mother_daughter_happiness.png";
import womanWorkingImg from "@assets/generated_images/woman_working_happily.png";
import happyCoupleImg from "@assets/generated_images/happy_couple_embracing.png";

export default function BlogPage() {
  const featuredPost = {
    title:
      "Understanding Anxiety: A Complete Guide to Managing Your Mental Health",
    excerpt:
      "Anxiety is one of the most common mental health conditions, affecting millions worldwide. Learn about its causes, symptoms, and effective strategies for management.",
    date: "January 5, 2024",
    author: "Dr. Avanya Sharma",
    readTime: "8 min read",
    image: relaxedWomanImg,
    category: "Mental Health",
  };

  const posts = [
    {
      title: "How to Handle Stress in Daily Life",
      excerpt:
        "Learn practical techniques to manage stress and maintain balance.",
      date: "January 15, 2024",
      readTime: "5 min",
      image: womanWorkingImg,
      category: "Stress Management",
    },
    {
      title: "Building Stronger Relationships",
      excerpt: "Tips for improving communication with your loved ones.",
      date: "January 10, 2024",
      readTime: "6 min",
      image: motherDaughterImg,
      category: "Relationships",
    },
    {
      title: "The Power of Mindfulness",
      excerpt: "Discover how mindfulness can transform your mental health.",
      date: "January 5, 2024",
      readTime: "4 min",
      image: happyCoupleImg,
      category: "Mindfulness",
    },
    {
      title: "Overcoming Depression: First Steps",
      excerpt:
        "A compassionate guide to understanding and taking the first steps.",
      date: "December 28, 2023",
      readTime: "7 min",
      image: relaxedWomanImg,
      category: "Depression",
    },
    {
      title: "Self-Care Isn't Selfish",
      excerpt:
        "Why prioritizing self-care is essential for your mental health.",
      date: "December 20, 2023",
      readTime: "5 min",
      image: womanWorkingImg,
      category: "Self-Care",
    },
    {
      title: "Navigating Work-Life Balance",
      excerpt:
        "Practical strategies for maintaining boundaries and preventing burnout.",
      date: "December 15, 2023",
      readTime: "6 min",
      image: motherDaughterImg,
      category: "Work-Life",
    },
  ];

  const categories = [
    "All Posts",
    "Mental Health",
    "Relationships",
    "Stress Management",
    "Mindfulness",
    "Self-Care",
    "Depression",
    "Anxiety",
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Mental Health Blog | Tips from Indore Psychologist"
        description="Read expert counseling advice from Indore psychologist Avanya Singh. Explore wellbeing guides and book a supportive session today."
      />
      <section className="relative py-14 lg:py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#17773c]/10 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-lg">
                Our Blog
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-1">
              Mental Health Blog
              <br />
              <span className="text-transparent bg-clip-text bg-[#17773c] italic">
                Tips from Indore Psychologist
              </span>
            </h1>
            <p className="text-gray-900 max-w-2xl mx-auto text-lg leading-relaxed">
              Expert articles, tips, and resources to support your mental health
              journey.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4 lg:py-4 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="group grid lg:grid-cols-2 gap-8 mb-20 p-4 lg:p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-2xl transition-all duration-500">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-700"
                data-testid="img-featured-post"
              />
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white text-xs px-4 py-2 rounded-full font-medium">
                <Sparkles size={12} /> Featured
              </div>
            </div>
            <div className="flex flex-col justify-center py-4">
              <span className="inline-block text-[#17773c] text-sm font-semibold mb-4 px-3 py-1 bg-[#17773c]/10 rounded-full w-fit">
                {featuredPost.category}
              </span>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight mb-4 group-hover:text-[#17773c] transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2">
                  <User size={14} className="text-[#17773c]" />{" "}
                  {featuredPost.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={14} className="text-[#17773c]" />{" "}
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} className="text-[#17773c]" />{" "}
                  {featuredPost.readTime}
                </span>
              </div>
              <a
                href="#"
                className="group/link inline-flex items-center gap-2 text-[#17773c] font-semibold hover:gap-3 transition-all"
                data-testid="link-read-featured"
              >
                Read Article{" "}
                <ArrowRight
                  size={18}
                  className="group-hover/link:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  index === 0
                    ? "bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white shadow-lg shadow-[#17773c]/25"
                    : "bg-gray-50 text-foreground hover:bg-[#17773c] hover:text-bg-[#17773c] hover:shadow-lg"
                }`}
                data-testid={`category-${index}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                data-testid={`blog-card-${index}`}
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block text-[#17773c] text-xs font-semibold mb-3 px-3 py-1 bg-[#17773c]/10 rounded-full">
                    {post.category}
                  </span>
                  <h3 className="font-display text-xl mb-3 group-hover:text-[#17773c] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-gray-100 pt-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-16">
            <button
              className="group bg-[#17773c] to-[#17773c]-dark text-white px-10 py-5 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-3"
              data-testid="button-load-more"
            >
              Load More Articles{" "}
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>
      </section>

      {/* <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#17773c]/20 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
            Subscribe to Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17773c] to-[#17773c]">Newsletter</span>
          </h2>
          <p className="text-muted-foreground mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Get weekly mental health tips, new articles, and exclusive content delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-2 border-gray-200 focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 transition-all"
              data-testid="input-newsletter-email"
            />
            <button
              type="submit"
              className="group bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 transition-all inline-flex items-center justify-center gap-2"
              data-testid="button-subscribe"
            >
              Subscribe <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </section> */}
    </div>
  );
}

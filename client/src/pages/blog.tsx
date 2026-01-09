import { ArrowRight, Calendar, User, Clock, ChevronRight } from "lucide-react";

import relaxedWomanImg from "@assets/generated_images/relaxed_happy_woman.png";
import motherDaughterImg from "@assets/generated_images/mother_daughter_happiness.png";
import womanWorkingImg from "@assets/generated_images/woman_working_happily.png";
import happyCoupleImg from "@assets/generated_images/happy_couple_embracing.png";

export default function BlogPage() {
  const featuredPost = {
    title: "Understanding Anxiety: A Complete Guide to Managing Your Mental Health",
    excerpt: "Anxiety is one of the most common mental health conditions, affecting millions worldwide. Learn about its causes, symptoms, and effective strategies for management.",
    date: "January 5, 2024",
    author: "Dr. Avanya Sharma",
    readTime: "8 min read",
    image: relaxedWomanImg,
    category: "Mental Health",
  };

  const posts = [
    {
      title: "How to Handle Stress in Daily Life",
      excerpt: "Learn practical techniques to manage stress and maintain balance in your busy schedule.",
      date: "January 15, 2024",
      author: "Dr. Avanya",
      readTime: "5 min",
      image: womanWorkingImg,
      category: "Stress Management",
    },
    {
      title: "Building Stronger Relationships",
      excerpt: "Tips for improving communication with your loved ones and strengthening bonds.",
      date: "January 10, 2024",
      author: "Dr. Avanya",
      readTime: "6 min",
      image: motherDaughterImg,
      category: "Relationships",
    },
    {
      title: "The Power of Mindfulness",
      excerpt: "Discover how mindfulness can transform your mental health and daily well-being.",
      date: "January 5, 2024",
      author: "Dr. Avanya",
      readTime: "4 min",
      image: happyCoupleImg,
      category: "Mindfulness",
    },
    {
      title: "Overcoming Depression: First Steps",
      excerpt: "A compassionate guide to understanding and taking the first steps to overcome depression.",
      date: "December 28, 2023",
      author: "Dr. Avanya",
      readTime: "7 min",
      image: relaxedWomanImg,
      category: "Depression",
    },
    {
      title: "Self-Care Isn't Selfish",
      excerpt: "Why prioritizing self-care is essential for your mental health and relationships.",
      date: "December 20, 2023",
      author: "Dr. Avanya",
      readTime: "5 min",
      image: womanWorkingImg,
      category: "Self-Care",
    },
    {
      title: "Navigating Work-Life Balance",
      excerpt: "Practical strategies for maintaining boundaries and preventing burnout.",
      date: "December 15, 2023",
      author: "Dr. Avanya",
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
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Our Blog</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Insights & Inspiration for
              <br />
              <span className="text-brown italic">Your Mental Wellness</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Expert articles, tips, and resources to support your mental health journey.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover min-h-[300px]"
                data-testid="img-featured-post"
              />
              <div className="absolute top-4 left-4 bg-brown text-white text-xs px-3 py-1 rounded-full">
                Featured
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-brown text-sm font-medium mb-3">{featuredPost.category}</span>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <User size={14} /> {featuredPost.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {featuredPost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} /> {featuredPost.readTime}
                </span>
              </div>
              <a
                href="#"
                className="text-brown font-medium inline-flex items-center gap-2 hover:gap-3 transition-all"
                data-testid="link-read-featured"
              >
                Read Article <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-brown text-white"
                    : "bg-cream text-foreground hover:bg-brown hover:text-white"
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
                className="bg-cream rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group"
                data-testid={`blog-card-${index}`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-brown text-xs font-medium">{post.category}</span>
                  <h3 className="font-display text-xl mb-3 mt-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <a
                    href="#"
                    className="text-brown font-medium inline-flex items-center gap-2 hover:gap-3 transition-all text-sm mt-4"
                  >
                    Read More <ChevronRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
              data-testid="button-load-more"
            >
              Load More Articles <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get weekly mental health tips, new articles, and exclusive content delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-brown"
              data-testid="input-newsletter-email"
            />
            <button
              type="submit"
              className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all"
              data-testid="button-subscribe"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

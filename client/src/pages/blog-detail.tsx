import { useParams, Link } from "wouter";
import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

import relaxedWomanImg from "@assets/generated_images/relaxed_happy_woman.png";
import motherDaughterImg from "@assets/generated_images/mother_daughter_happiness.png";
import womanWorkingImg from "@assets/generated_images/woman_working_happily.png";
import happyCoupleImg from "@assets/generated_images/happy_couple_embracing.png";

const blogData: Record<string, {
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  author: string;
  readTime: string;
  category: string;
  image: string;
}> = {
  "how-to-handle-stress-in-daily-life": {
    title: "How to Handle Stress in Daily Life",
    excerpt: "Learn practical techniques to manage stress and maintain balance in your everyday life.",
    content: [
      "Stress is an inevitable part of modern life, but how we manage it can make all the difference in our mental and physical health. In today's fast-paced world, finding effective ways to cope with stress is more important than ever.",
      "One of the most effective strategies is practicing mindfulness and deep breathing exercises. When you feel overwhelmed, take a moment to pause and focus on your breath. Inhale slowly for four counts, hold for four counts, and exhale for four counts. This simple technique activates your parasympathetic nervous system and helps calm your mind.",
      "Physical activity is another powerful stress-buster. Regular exercise releases endorphins, the body's natural mood elevators. Even a 20-minute walk can significantly reduce stress levels and improve your overall mood.",
      "Setting boundaries is crucial for managing stress. Learn to say no to commitments that don't align with your priorities. Protect your personal time and create space for activities that bring you joy and relaxation.",
      "Finally, don't underestimate the power of social connections. Talking to a trusted friend, family member, or therapist can provide valuable perspective and emotional support during challenging times.",
    ],
    date: "January 15, 2024",
    author: "Avanya Singh",
    readTime: "5 min read",
    category: "Stress Management",
    image: relaxedWomanImg,
  },
  "building-stronger-relationships": {
    title: "Building Stronger Relationships",
    excerpt: "Tips for improving communication with your loved ones and fostering deeper connections.",
    content: [
      "Strong relationships are the foundation of a fulfilling life. Whether with a partner, family member, or friend, the quality of our connections significantly impacts our mental health and overall happiness.",
      "Effective communication is at the heart of every healthy relationship. This means not just talking, but truly listening. Practice active listening by giving your full attention, asking clarifying questions, and reflecting back what you've heard.",
      "Expressing appreciation regularly strengthens bonds. Make it a habit to acknowledge the positive things your loved ones do. Simple words of gratitude can have a profound impact on relationship satisfaction.",
      "Conflict is natural in any relationship, but how you handle it matters. Approach disagreements with curiosity rather than defensiveness. Use 'I' statements to express your feelings without blaming the other person.",
      "Quality time is essential. In our busy lives, it's easy to be physically present but mentally elsewhere. Put away distractions and be fully present during your interactions with loved ones.",
      "Remember that healthy relationships require ongoing effort. Regular check-ins about how the relationship is going can help address small issues before they become big problems.",
    ],
    date: "January 10, 2024",
    author: "Avanya Singh",
    readTime: "6 min read",
    category: "Relationships",
    image: motherDaughterImg,
  },
  "the-power-of-mindfulness": {
    title: "The Power of Mindfulness",
    excerpt: "Discover how mindfulness can transform your mental health and bring peace to your daily life.",
    content: [
      "Mindfulness is the practice of being fully present in the moment, aware of where we are and what we're doing, without being overly reactive or overwhelmed by what's happening around us.",
      "Research has shown that regular mindfulness practice can reduce anxiety, depression, and stress while improving focus, emotional regulation, and overall well-being. The benefits extend to physical health as well, including better sleep and reduced blood pressure.",
      "Starting a mindfulness practice doesn't require hours of meditation. Begin with just five minutes a day. Find a quiet spot, sit comfortably, and focus on your breath. When your mind wanders—and it will—gently bring your attention back without judgment.",
      "Mindfulness can be incorporated into everyday activities. Try eating a meal without distractions, really tasting and savoring each bite. Or take a mindful walk, noticing the sensations in your body and the world around you.",
      "Body scan meditation is another powerful technique. Starting from your toes and moving up to your head, pay attention to sensations in each part of your body. This practice helps you become more aware of physical tension and emotional stress.",
      "Remember, mindfulness is a skill that develops with practice. Be patient with yourself as you cultivate this life-changing habit.",
    ],
    date: "January 5, 2024",
    author: "Avanya Singh",
    readTime: "4 min read",
    category: "Mindfulness",
    image: womanWorkingImg,
  },
  "overcoming-depression-first-steps": {
    title: "Overcoming Depression: First Steps",
    excerpt: "A compassionate guide to understanding depression and taking the first steps toward recovery.",
    content: [
      "Depression is more than just feeling sad. It's a complex mental health condition that affects how you think, feel, and handle daily activities. If you're struggling with depression, know that you're not alone and recovery is possible.",
      "The first step is acknowledging what you're experiencing. Depression often comes with feelings of shame or weakness, but seeking help is actually a sign of strength. There's no shame in reaching out for support.",
      "Consider speaking with a mental health professional. A therapist can provide a safe space to explore your feelings and develop coping strategies. Cognitive-behavioral therapy (CBT) has been shown to be particularly effective for depression.",
      "Small daily habits can make a significant difference. Try to maintain a regular sleep schedule, eat nutritious meals, and incorporate gentle physical activity into your routine. Even when motivation is low, these basics support your mental health.",
      "Stay connected to others, even when you feel like withdrawing. Social support is crucial during difficult times. Reach out to trusted friends or family members, or consider joining a support group.",
      "Be patient and compassionate with yourself. Recovery from depression isn't linear—there will be good days and harder days. Celebrate small victories and don't be discouraged by setbacks.",
    ],
    date: "December 28, 2023",
    author: "Avanya Singh",
    readTime: "7 min read",
    category: "Depression",
    image: happyCoupleImg,
  },
  "self-care-isnt-selfish": {
    title: "Self-Care Isn't Selfish",
    excerpt: "Why prioritizing self-care is essential for your mental health and everyone around you.",
    content: [
      "In a culture that often glorifies busyness and self-sacrifice, taking time for yourself can feel indulgent or even selfish. But self-care isn't a luxury—it's a necessity for maintaining mental and physical health.",
      "Think of self-care like putting on your own oxygen mask first on an airplane. You can't effectively care for others if you're running on empty. Taking care of yourself actually makes you better equipped to support those around you.",
      "Self-care looks different for everyone. For some, it might be a quiet evening with a good book. For others, it could be an intense workout or creative activity. The key is identifying what truly replenishes your energy and makes you feel good.",
      "Start by setting boundaries around your time and energy. It's okay to decline invitations or requests that don't serve your well-being. Learning to say no is an important form of self-care.",
      "Make self-care a regular part of your routine, not just something you do when you're burned out. Schedule time for activities that nourish you, just as you would schedule important appointments.",
      "Remember that self-care also includes seeking professional help when needed. There's no shame in talking to a therapist or counselor to work through challenges and develop healthy coping strategies.",
    ],
    date: "December 20, 2023",
    author: "Avanya Singh",
    readTime: "5 min read",
    category: "Self-Care",
    image: relaxedWomanImg,
  },
  "navigating-work-life-balance": {
    title: "Navigating Work-Life Balance",
    excerpt: "Practical strategies for maintaining boundaries and preventing burnout in today's demanding world.",
    content: [
      "Work-life balance has become increasingly challenging in our always-connected world. The boundaries between professional and personal life have blurred, leading to rising rates of burnout and stress.",
      "Start by clearly defining your working hours and sticking to them. If you work from home, create a dedicated workspace and 'commute' to and from it each day, even if that just means a short walk around the block.",
      "Learn to prioritize ruthlessly. Not everything on your to-do list is equally important. Use frameworks like the Eisenhower Matrix to distinguish between urgent and important tasks, and let go of things that don't truly matter.",
      "Take regular breaks throughout the day. The Pomodoro Technique—working in focused 25-minute intervals followed by short breaks—can help maintain productivity while preventing mental fatigue.",
      "Protect your personal time fiercely. Just as you schedule work meetings, schedule time for family, hobbies, exercise, and rest. These aren't optional extras—they're essential for sustained performance and well-being.",
      "Finally, have honest conversations with your employer about workload and expectations. Many organizations are becoming more supportive of work-life balance, but they may not know you're struggling unless you speak up.",
    ],
    date: "December 15, 2023",
    author: "Avanya Singh",
    readTime: "6 min read",
    category: "Work-Life",
    image: womanWorkingImg,
  },
  "understanding-anxiety": {
    title: "Understanding Anxiety: A Complete Guide",
    excerpt: "Learn about the causes, symptoms, and effective strategies for managing anxiety.",
    content: [
      "Anxiety is one of the most common mental health conditions, affecting millions of people worldwide. Understanding what anxiety is and how it manifests is the first step toward effective management.",
      "Anxiety is your body's natural response to stress. It's the feeling of fear or apprehension about what's to come. While occasional anxiety is normal, persistent or overwhelming anxiety can interfere with daily life.",
      "Physical symptoms of anxiety include rapid heartbeat, sweating, trembling, shortness of breath, and digestive issues. Psychological symptoms may include persistent worry, difficulty concentrating, irritability, and sleep problems.",
      "Cognitive-behavioral therapy (CBT) is one of the most effective treatments for anxiety. It helps you identify and change negative thought patterns that contribute to anxiety. Exposure therapy, where you gradually face feared situations, can also be highly effective.",
      "Lifestyle changes can significantly reduce anxiety. Regular exercise, adequate sleep, limiting caffeine and alcohol, and practicing relaxation techniques like deep breathing and meditation all contribute to better anxiety management.",
      "If anxiety is significantly impacting your life, don't hesitate to seek professional help. A mental health professional can work with you to develop a personalized treatment plan that may include therapy, medication, or a combination of both.",
    ],
    date: "December 10, 2023",
    author: "Avanya Singh",
    readTime: "8 min read",
    category: "Mental Health",
    image: happyCoupleImg,
  },
  "healing-from-trauma": {
    title: "Healing from Trauma: A Journey of Recovery",
    excerpt: "Understanding trauma and finding pathways to healing and resilience.",
    content: [
      "Trauma can result from any experience that overwhelms our ability to cope. Whether from a single event or ongoing circumstances, trauma leaves lasting imprints on our minds and bodies.",
      "Healing from trauma is not about forgetting what happened or pretending it didn't affect you. It's about integrating the experience in a way that allows you to move forward without being controlled by the past.",
      "Trauma-focused therapies like EMDR (Eye Movement Desensitization and Reprocessing) and trauma-focused CBT have been shown to be highly effective. These approaches help process traumatic memories and reduce their emotional intensity.",
      "Safety and stability are foundational to trauma recovery. This means creating a safe environment, establishing routines, and building a support network of trusted individuals who can offer understanding and encouragement.",
      "Body-based approaches can be particularly helpful, as trauma is often stored in the body. Practices like yoga, mindfulness, and somatic experiencing help reconnect with your body in a safe way.",
      "Recovery from trauma takes time and is rarely linear. There will be setbacks and difficult days. Working with a trauma-informed therapist can provide the guidance and support needed to navigate this journey.",
    ],
    date: "December 5, 2023",
    author: "Avanya Singh",
    readTime: "7 min read",
    category: "Trauma",
    image: motherDaughterImg,
  },
};

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogData[slug] : null;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = post ? `${post.title} - Avanya Singh Psychologist` : '';

  const handleShare = (platform: string) => {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'whatsapp':
        url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
        break;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Blog Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
          <Link href="/blog" className="bg-[#17773c] text-white px-6 py-3 rounded-full inline-flex items-center gap-2">
            <ArrowLeft size={18} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = Object.entries(blogData)
    .filter(([key]) => key !== slug)
    .slice(0, 3)
    .map(([key, value]) => ({ slug: key, ...value }));

  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-10 sm:py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-[#17773c] hover:text-[#125e30] mb-4 sm:mb-6 transition-colors text-sm sm:text-base"
            >
              <ArrowLeft size={16} className="sm:w-[18px] sm:h-[18px]" /> Back to Blog
            </Link>
            
            <span className="inline-block text-[#17773c] text-xs sm:text-sm font-semibold mb-3 sm:mb-4 px-2 sm:px-3 py-0.5 sm:py-1 bg-[#17773c]/10 rounded-full">
              {post.category}
            </span>
            
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mb-4 sm:mb-6">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8">
              <span className="flex items-center gap-1.5 sm:gap-2">
                <User size={14} className="text-[#17773c] sm:w-4 sm:h-4" /> {post.author}
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Calendar size={14} className="text-[#17773c] sm:w-4 sm:h-4" /> {post.date}
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Clock size={14} className="text-[#17773c] sm:w-4 sm:h-4" /> {post.readTime}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-sm text-muted-foreground flex items-center gap-2">
                <Share2 size={16} /> Share:
              </span>
              <button
                onClick={() => handleShare('facebook')}
                className="w-11 h-11 rounded-full bg-[#1877f2] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                data-testid="share-facebook"
              >
                <Facebook size={18} />
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="w-11 h-11 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                data-testid="share-twitter"
              >
                <Twitter size={18} />
              </button>
              <button
                onClick={() => handleShare('linkedin')}
                className="w-11 h-11 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                data-testid="share-linkedin"
              >
                <Linkedin size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-6 sm:py-8 lg:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            className="rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-[200px] sm:h-[300px] md:h-[400px] object-cover"
            />
          </motion.div>

          <motion.article
            className="prose prose-sm sm:prose-lg max-w-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {post.content.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-base sm:text-lg">
                {paragraph}
              </p>
            ))}
          </motion.article>

          <motion.div
            className="mt-12 pt-8 border-t border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Share this article:</span>
                <button
                  onClick={() => handleShare('facebook')}
                  className="w-11 h-11 rounded-full bg-[#1877f2] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Facebook size={18} />
                </button>
                <button
                  onClick={() => handleShare('twitter')}
                  className="w-11 h-11 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Twitter size={18} />
                </button>
                <button
                  onClick={() => handleShare('linkedin')}
                  className="w-11 h-11 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Linkedin size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl text-center mb-8 sm:mb-12">
            Related <span className="text-[#17773c]">Articles</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-8">
            {relatedPosts.map((relatedPost, index) => (
              <motion.article
                key={relatedPost.slug}
                className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <Link href={`/blog/${relatedPost.slug}`}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-6">
                    <span className="inline-block text-[#17773c] text-xs font-semibold mb-1.5 sm:mb-2 px-2 sm:px-3 py-0.5 sm:py-1 bg-[#17773c]/10 rounded-full">
                      {relatedPost.category}
                    </span>
                    <h3 className="font-display text-base sm:text-lg mb-1.5 sm:mb-2 group-hover:text-[#17773c] transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

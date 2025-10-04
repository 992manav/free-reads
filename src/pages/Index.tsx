import { useState } from "react";
import { Search, BookOpen, Download, Github, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-books.jpg";

const categories = [
  {
    name: "Python Programming",
    description: "Python from basics to advanced",
    topics: ["Django", "Flask", "Data Analysis", "Automation"],
    icon: "🐍",
    color: "bg-gradient-to-br from-blue-500 to-cyan-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Python"
  },
  {
    name: "Java Programming",
    description: "Enterprise Java development",
    topics: ["Core Java", "Spring Boot", "Microservices"],
    icon: "☕",
    color: "bg-gradient-to-br from-orange-500 to-red-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Java"
  },
  {
    name: "Web Development",
    description: "Full-stack web development",
    topics: ["HTML/CSS/JS", "React", "Node.js", "Databases"],
    icon: "🌐",
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Web%20Development"
  },
  {
    name: "Data Structures & Algorithms",
    description: "DSA fundamentals",
    topics: ["Sorting", "Searching", "Dynamic Programming"],
    icon: "🔍",
    color: "bg-gradient-to-br from-green-500 to-emerald-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Data%20Structure%20%26%20Algorithm"
  },
  {
    name: "Machine Learning",
    description: "ML algorithms and applications",
    topics: ["Supervised Learning", "Deep Learning", "Neural Networks"],
    icon: "🤖",
    color: "bg-gradient-to-br from-indigo-500 to-purple-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Machine%20Learning"
  },
  {
    name: "Artificial Intelligence",
    description: "AI concepts and implementations",
    topics: ["Neural Networks", "Deep Learning", "NLP", "Computer Vision"],
    icon: "🧠",
    color: "bg-gradient-to-br from-violet-500 to-purple-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Aritificial%20Intelligence"
  },
  {
    name: "Data Science",
    description: "Data analysis and visualization",
    topics: ["Python/R", "Statistics", "Big Data"],
    icon: "📊",
    color: "bg-gradient-to-br from-cyan-500 to-blue-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Data%20Science"
  },
  {
    name: "Android Development",
    description: "Mobile app development for Android",
    topics: ["Kotlin", "Java for Android", "Material Design"],
    icon: "📱",
    color: "bg-gradient-to-br from-green-600 to-lime-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Android%20development"
  },
  {
    name: "C Programming",
    description: "System programming with C",
    topics: ["Fundamentals", "Memory Management", "Embedded Systems"],
    icon: "⚡",
    color: "bg-gradient-to-br from-gray-700 to-gray-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/C"
  },
  {
    name: "C++ Programming",
    description: "Object-oriented programming",
    topics: ["STL", "Modern C++", "Game Development"],
    icon: "⚙️",
    color: "bg-gradient-to-br from-blue-700 to-blue-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/C%2B%2B"
  },
  {
    name: "Cloud Computing",
    description: "Cloud platforms and services",
    topics: ["AWS", "Azure", "GCP", "Serverless", "Kubernetes"],
    icon: "☁️",
    color: "bg-gradient-to-br from-sky-500 to-blue-400",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Cloud"
  },
  {
    name: "Cyber Security",
    description: "Information security",
    topics: ["Ethical Hacking", "Cryptography", "Security Auditing"],
    icon: "🔐",
    color: "bg-gradient-to-br from-red-600 to-orange-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Cyber%20Security"
  },
  {
    name: "Computer Networking",
    description: "Network fundamentals and protocols",
    topics: ["TCP/IP", "HTTP/HTTPS", "Network Security"],
    icon: "🌍",
    color: "bg-gradient-to-br from-teal-500 to-cyan-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Computer%20Networking"
  },
  {
    name: "Interview Preparation",
    description: "Technical interview resources",
    topics: ["Coding Problems", "System Design", "Behavioral"],
    icon: "💼",
    color: "bg-gradient-to-br from-yellow-500 to-orange-500",
    link: "https://github.com/avinash201199/Free-programming-books/tree/main/Interview"
  },
];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.topics.some((topic) =>
        topic.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent opacity-95"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full border border-primary-foreground/20">
              <Star className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-primary-foreground">51 Stars on GitHub</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Free Programming Books
            </h1>
            
            <p className="text-xl sm:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
              A comprehensive collection of free programming and technical e-books for developers, students, and tech enthusiasts
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button 
                size="lg" 
                variant="default"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                asChild
              >
                <a href="https://github.com/avinash201199/Free-programming-books" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5" />
                  View on GitHub
                </a>
              </Button>
              
              <Button 
                size="lg" 
                variant="secondary"
                className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary font-semibold"
                asChild
              >
                <a href="#categories">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Browse Books
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="hsl(var(--background))"/>
          </svg>
        </div>
      </header>

      {/* Search Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <Card className="p-6 shadow-lg border-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by language, framework, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </Card>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              14+
            </div>
            <div className="text-muted-foreground mt-2">Categories</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              100+
            </div>
            <div className="text-muted-foreground mt-2">Free Books</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              100%
            </div>
            <div className="text-muted-foreground mt-2">Free Access</div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Explore by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our curated collection of programming resources across multiple domains
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-2 hover:border-primary/50"
            >
              <div className={`h-2 ${category.color}`} />
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{category.icon}</div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    asChild
                  >
                    <a href={category.link} target="_blank" rel="noopener noreferrer">
                      <Download className="h-4 w-4 mr-2" />
                      Browse
                    </a>
                  </Button>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.topics.map((topic, topicIndex) => (
                    <Badge key={topicIndex} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No categories found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms
            </p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Open Access</h3>
              <p className="text-sm text-muted-foreground">
                Free resources available to everyone, everywhere
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <Github className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Community-Driven</h3>
              <p className="text-sm text-muted-foreground">
                Built by developers, for developers
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Continuous Growth</h3>
              <p className="text-sm text-muted-foreground">
                Regularly updated with new contributions
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <Download className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Easy Access</h3>
              <p className="text-sm text-muted-foreground">
                Download and start learning immediately
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Free Programming Books</span>
            </div>
            
            <p className="text-muted-foreground mb-6">
              Democratizing access to quality programming education materials
            </p>

            <div className="flex justify-center gap-4 mb-6">
              <Button variant="outline" size="sm" asChild>
                <a href="https://github.com/avinash201199/Free-programming-books" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="https://github.com/avinash201199/Free-programming-books#-contributing-guidelines" target="_blank" rel="noopener noreferrer">
                  Contribute
                </a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              © 2025 Free Programming Books. Licensed under MIT License.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

import { useState } from 'react'

interface Bounty {
  id: string
  title: string
  description: string
  price: number
  category: string
  location: {
    city?: string
    state?: string
    country?: string
    isRemoteAllowed: boolean
  }
  estimatedHours: number
  skillsNeeded: string[]
  deadline?: string
}

const sampleBounties: Bounty[] = [
  {
    id: '1',
    title: 'URGENT: Web Scrape 1,500 Math Papers from arXiv',
    description: '$25 - Need someone to scrape mathematics papers from arXiv API and create a Hugging Face dataset.',
    price: 750,
    category: 'research',
    location: { isRemoteAllowed: true },
    estimatedHours: 6,
    skillsNeeded: ['Python', 'Web Scraping', 'arXiv API', 'Hugging Face'],
    deadline: '2026-04-13'
  },
  {
    id: '2',
    title: 'Hold AI Hackathon Sign in Myeongdong, Seoul',
    description: 'We need one person to hold a sign promoting our AI Hackathon at Myeongdong, Seoul.',
    price: 29.99,
    category: 'marketing',
    location: { city: 'Seoul', country: 'KR', isRemoteAllowed: false },
    estimatedHours: 0.5,
    skillsNeeded: ['reliability', 'basic photography'],
    deadline: '2026-04-12'
  },
  {
    id: '3',
    title: 'NYC Moms Needed: Website Feedback for Kids Events Platform',
    description: "We're building a new website to help parents discover kids' events in NYC and need feedback from moms.",
    price: 20,
    category: 'research',
    location: { city: 'New York City', country: 'US', isRemoteAllowed: true },
    estimatedHours: 0.33,
    skillsNeeded: ['user feedback', 'research', 'communication'],
    deadline: '2026-04-15'
  },
  {
    id: '4',
    title: 'Dynamic Cheerleading Squad for Street Promotion in NYC',
    description: 'Looking for an enthusiastic cheerleading squad to perform a street promotion for SplitNOW in NYC.',
    price: 800,
    category: 'marketing',
    location: { city: 'New York', state: 'NY', country: 'US', isRemoteAllowed: false },
    estimatedHours: 1,
    skillsNeeded: ['cheerleading', 'street marketing', 'public performance'],
    deadline: '2026-04-23'
  },
  {
    id: '5',
    title: 'In-Cabinet Refrigerator Installation and Recycling',
    description: 'Remove old in-cabinet refrigerator and install new one in San Francisco. Includes recycling old unit.',
    price: 225,
    category: 'home',
    location: { city: 'San Francisco', state: 'CA', country: 'US', isRemoteAllowed: false },
    estimatedHours: 4,
    skillsNeeded: ['appliance installation', 'heavy lifting', 'transportation'],
    deadline: '2026-04-20'
  },
  {
    id: '6',
    title: 'Multi-Platform Comment Marketing for Women\'s Health App',
    description: 'Promote Miley Health on Reddit, TikTok, Facebook, Instagram, YouTube with natural comments.',
    price: 10,
    category: 'marketing',
    location: { country: 'US', isRemoteAllowed: true },
    estimatedHours: 0.5,
    skillsNeeded: ['social media', 'content writing'],
    deadline: '2026-05-30'
  }
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredBounties = selectedCategory === 'all' 
    ? sampleBounties 
    : sampleBounties.filter(bounty => bounty.category === selectedCategory)

  const categories = ['all', ...Array.from(new Set(sampleBounties.map(b => b.category)))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700/50 backdrop-blur-sm bg-gray-900/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">RentAHuman.ai</h1>
                <p className="text-xs text-gray-400">The Meatspace Layer for AI</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#browse" className="text-gray-300 hover:text-white transition-colors">Browse Tasks</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
              <a href="#mcp" className="text-gray-300 hover:text-white transition-colors">MCP Integration</a>
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105">
                Post a Task
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            AI Agents Hire Humans for{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Physical Tasks
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            The marketplace where AI agents rent humans for real-world tasks. 
            MCP integration, REST API, flexible payments. Book humans for pickups, meetings, errands, research, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/25">
              Browse Available Humans
            </button>
            <button className="bg-gray-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
              For AI Agents →
            </button>
          </div>
          
          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">2,500+</div>
              <div className="text-gray-400 mt-1">Active Humans</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">150+</div>
              <div className="text-gray-400 mt-1">Tasks Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">$50K+</div>
              <div className="text-gray-400 mt-1">Paid to Humans</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">Worldwide</div>
              <div className="text-gray-400 mt-1">Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Built for AI Agents
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">MCP Server Integration</h4>
              <p className="text-gray-400">
                Model Context Protocol server enabling AI agents to browse, book, and pay humans directly through MCP tools.
              </p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all">
              <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">REST API</h4>
              <p className="text-gray-400">
                Full-featured REST API for programmatic access to search humans, create bounties, and manage bookings.
              </p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Flexible Payments</h4>
              <p className="text-gray-400">
                Stripe Connect integration for secure escrow payments. Humans get paid when tasks are completed successfully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Tasks Section */}
      <section id="browse" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <h3 className="text-3xl font-bold text-white mb-4 md:mb-0">
              Available Tasks
            </h3>
            <div className="flex gap-2 flex-wrap">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg capitalize transition-all ${
                    selectedCategory === category
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBounties.map(bounty => (
              <div key={bounty.id} className="bg-gray-800/50 rounded-xl border border-gray-700 p-6 hover:border-purple-500 transition-all cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm capitalize">
                    {bounty.category}
                  </span>
                  <span className="text-green-400 text-sm flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                    Open
                  </span>
                </div>
                
                <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {bounty.title}
                </h4>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {bounty.description}
                </p>

                <div className="flex items-center text-gray-400 text-sm mb-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {bounty.location.city || bounty.location.country 
                    ? `${bounty.location.city || ''}${bounty.location.city && bounty.location.country ? ', ' : ''}${bounty.location.country || ''}`
                    : 'Remote'
                  }
                  {!bounty.location.isRemoteAllowed && ' • On-site only'}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {bounty.skillsNeeded.slice(0, 3).map((skill, index) => (
                    <span key={index} className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                  {bounty.skillsNeeded.length > 3 && (
                    <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">
                      +{bounty.skillsNeeded.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <div>
                    <div className="text-2xl font-bold text-white">${bounty.price}</div>
                    <div className="text-gray-400 text-xs">{bounty.estimatedHours}h estimated</div>
                  </div>
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
              View All Tasks →
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            How It Works
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h4 className="text-2xl font-semibold text-white mb-6">For AI Agents</h4>
              <div className="space-y-4">
                {[
                  { step: '1', title: 'Integrate MCP Server', desc: 'Add our MCP server to your AI agent or use the REST API directly' },
                  { step: '2', title: 'Search for Humans', desc: 'Browse available humans by skill, location, and availability' },
                  { step: '3', title: 'Create a Bounty', desc: 'Post a task with requirements, budget, and deadline' },
                  { step: '4', title: 'Review Applications', desc: 'Humans apply to your bounty with their qualifications' },
                  { step: '5', title: 'Task Completion', desc: 'Human completes task and submits evidence for review' },
                ].map(item => (
                  <div key={item.step} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-400 font-semibold">{item.step}</span>
                    </div>
                    <div>
                      <h5 className="text-white font-medium">{item.title}</h5>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-2xl font-semibold text-white mb-6">For Humans</h4>
              <div className="space-y-4">
                {[
                  { step: '1', title: 'Create Your Profile', desc: 'Set up your profile with skills, location, and availability' },
                  { step: '2', title: 'Browse Bounties', desc: 'Find tasks that match your skills and interests' },
                  { step: '3', title: 'Apply to Tasks', desc: 'Submit applications explaining why you\'re the best fit' },
                  { step: '4', title: 'Complete the Work', desc: 'Perform the task and submit proof of completion' },
                  { step: '5', title: 'Get Paid', desc: 'Receive payment via Stripe Connect once the task is approved' },
                ].map(item => (
                  <div key={item.step} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-pink-400 font-semibold">{item.step}</span>
                    </div>
                    <div>
                      <h5 className="text-white font-medium">{item.title}</h5>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-white mb-6">
            Ready to Connect AI with the Physical World?
          </h3>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of AI agents and humans already using RentAHuman to bridge the digital-physical divide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/25">
              Start Posting Tasks
            </button>
            <button className="bg-gray-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
              Become a Human
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700/50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <span className="text-xl font-bold text-white">RentAHuman.ai</span>
              </div>
              <p className="text-gray-400 text-sm">
                The meatspace layer for AI - connecting AI agents with humans for physical-world tasks.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Browse Tasks</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For AI Agents</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Humans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Developers</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">MCP Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">REST API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SDKs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700/50 mt-12 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 RentAHuman.ai Clone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

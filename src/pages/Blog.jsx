import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import BlogCard from '../components/Blog/BlogCard'
import blogsData from '../data/blogs'
import {
  Plus,
  X,
  Upload,
  Send,
  Tag,
  Calendar,
  Search,
} from 'lucide-react'
import blogLogo from '../assets/images/Webpage.jpeg'

const categories = ['All', 'NOC Guide', 'Survey', 'Updates', 'Industry', 'Tips']

export default function Blog() {
  const [blogs, setBlogs] = useState(blogsData)
  const [showForm, setShowForm] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = activeCategory === 'All' || blog.category === activeCategory
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const onSubmit = (data) => {
    const newBlog = {
      id: blogs.length + 1,
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      author: data.author || 'Airport NOC Experts',
      date: new Date().toISOString().split('T')[0],
      category: data.category,
      image: data.image || 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&q=80',
    }
    setBlogs([newBlog, ...blogs])
    reset()
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <img src={blogLogo} alt="Airport NOC Experts" className="h-16 w-auto mx-auto mb-4" />
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/20 text-primary mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Daily Insights & Updates
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Stay informed with the latest news, guides, and expert insights on Airport NOC clearances
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search blogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full md:w-64 pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                />
              </div>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center gap-2 text-sm whitespace-nowrap"
              >
                {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {showForm ? 'Cancel' : 'New Blog'}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-8"
              >
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
                  <h3 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-primary" />
                    Upload New Blog
                  </h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="blog-title" className="block text-sm font-medium text-gray-700 mb-1">
                          Blog Title
                        </label>
                        <input
                          id="blog-title"
                          type="text"
                          placeholder="Enter blog title"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                          {...register('title', { required: 'Title is required' })}
                        />
                        {errors.title && (
                          <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="blog-category" className="block text-sm font-medium text-gray-700 mb-1">
                          Category
                        </label>
                        <select
                          id="blog-category"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                          {...register('category', { required: 'Category is required' })}
                        >
                          <option value="">Select category</option>
                          <option value="NOC Guide">NOC Guide</option>
                          <option value="Survey">Survey</option>
                          <option value="Updates">Updates</option>
                          <option value="Industry">Industry</option>
                          <option value="Tips">Tips</option>
                        </select>
                        {errors.category && (
                          <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="blog-author" className="block text-sm font-medium text-gray-700 mb-1">
                          Author Name
                        </label>
                        <input
                          id="blog-author"
                          type="text"
                          placeholder="Author name"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                          {...register('author')}
                        />
                      </div>
                      <div>
                        <label htmlFor="blog-image" className="block text-sm font-medium text-gray-700 mb-1">
                          Image URL
                        </label>
                        <input
                          id="blog-image"
                          type="url"
                          placeholder="https://example.com/image.jpg"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                          {...register('image')}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="blog-excerpt" className="block text-sm font-medium text-gray-700 mb-1">
                        Short Description
                      </label>
                      <input
                        id="blog-excerpt"
                        type="text"
                        placeholder="Brief summary of the blog"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                        {...register('excerpt', { required: 'Description is required' })}
                      />
                      {errors.excerpt && (
                        <p className="text-red-500 text-xs mt-1">{errors.excerpt.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="blog-content" className="block text-sm font-medium text-gray-700 mb-1">
                        Blog Content
                      </label>
                      <textarea
                        id="blog-content"
                        rows={6}
                        placeholder="Write your blog content here..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                        {...register('content', { required: 'Content is required' })}
                      />
                      {errors.content && (
                        <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Publish Blog
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {filteredBlogs.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBlogs.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No blogs found</p>
              <p className="text-gray-400 text-sm">Try a different search or category</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

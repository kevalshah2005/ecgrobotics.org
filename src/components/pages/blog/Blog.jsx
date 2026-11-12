import React, { useEffect, useState } from 'react'
import './Blog.css'
import BlogTimeline from './BlogTimeline'

import logo731 from '/assets/logo731.webp'
import logo5795 from '/assets/logo5795.webp'
import logo6183 from '/assets/logo6183.webp'
import logo10195 from '/assets/logo10195.webp'
import logo1533 from '/assets/logo1533.webp'
import logo from '/assets/logo.webp'

const teamLogos = {
  '731': logo731,
  '5795': logo5795,
  '6183': logo6183,
  '10195': logo10195,
  '1533': logo1533
}

function parseFolderName(folderName) {
  // folderName like "10195_091125_NightOwlsCompeteAtTheCarolinaPremierEvent"
  const parts = folderName.split('_')
  const author = parts[0] || 'Unknown'
  const dateStr = parts[1] || ''
  let titleSlug = parts.slice(2).join('_') || ''

  // Convert camel-case / joinedWords to spaced words (and underscores to spaces)
  titleSlug = titleSlug.replace(/_/g, ' ')
  titleSlug = titleSlug.replace(/([a-z])([A-Z])/g, '$1 $2')
  titleSlug = titleSlug.replace(/\b\w/g, c => c.toUpperCase())

  // Parse MMDDYY -> YYYY-MM-DD (assume 20YY)
  let publishDate = ''
  if (dateStr && dateStr.length === 6) {
    const mm = dateStr.slice(0, 2)
    const dd = dateStr.slice(2, 4)
    const yy = dateStr.slice(4, 6)
    const year = '20' + yy
    publishDate = `${year}-${mm}-${dd}`
  }

  return {
    author,
    publishDate,
    title: titleSlug || 'Untitled'
  }
}

export default function Blog() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    // <-- IMPORTANT: relative path because Blogs is a sibling folder of this file
    const modules = import.meta.glob('./Blogs/*/Post.jsx', { eager: true })

    const loaded = Object.entries(modules).map(([path, module]) => {
      // path example: '/src/components/pages/blog/Blogs/10195_091125_NightOwls.../Post.jsx'
      const folderName = path.split('/').slice(-2, -1)[0]

      // prefer module.postData if present, otherwise parse folder name
      let postData = module.postData || {}

      if (!postData.title || !postData.author || !postData.publishDate || !postData.thumbnail) {
        const parsed = parseFolderName(folderName)
        postData = {
          title: postData.title || parsed.title,
          author: postData.author || parsed.author,
          publishDate: postData.publishDate || parsed.publishDate || '',
          // pick provided thumbnail, otherwise the team logo by author id, otherwise default to 10195 logo
          thumbnail: postData.thumbnail || teamLogos[parsed.author] || logo
        }
      }

      return {
        Component: module.default,
        postData,
        folderName,
        path
      }
    })

    // sort newest -> oldest if publishDate exists
    loaded.sort((a, b) => {
      const da = a.postData.publishDate ? new Date(a.postData.publishDate) : new Date(0)
      const db = b.postData.publishDate ? new Date(b.postData.publishDate) : new Date(0)
      return db - da
    })

    setPosts(loaded)
  }, [])

  return (
    <div className="blogs-main">
      <div className="ecg-shell">
        <header className="ecg-pagehead">
          <h1 className="ecg-pagehead-title ecg-mask"><span>Welcome to the ECG Robotics Blog!</span></h1>
          <p className="ecg-pagehead-deck blogs-text ecg-enter" style={{ '--ecg-i': 1 }}>
            This is where you can find blogs from ECG Robotics, FTC 731, 5795, 6183, 10195, and FRC 1533.
          </p>
        </header>

        {posts.length === 0 && <p className="no-posts">No posts found</p>}
      </div>

      {/* Outside the shell on purpose: the timeline starts on the shell's left edge
          and runs to the right edge of the window (see .timeline-scroll). */}
      {posts.length > 0 && <BlogTimeline posts={posts} />}
    </div>
  )
}
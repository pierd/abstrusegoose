import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout.tsx'
import Home from './pages/Home.tsx'
import About from './pages/About.tsx'
import AboutThisMirror from './pages/AboutThisMirror.tsx'
import Faq from './pages/Faq.tsx'
import Archive from './pages/Archive.tsx'
import FeedTheGoose from './pages/FeedTheGoose.tsx'
import ComicStrip from './pages/ComicStrip.tsx'
import MissingSecretArchive from './pages/MissingSecretArchive.tsx'
import RandomStrip from './pages/RandomStrip.tsx'
import Offline from './pages/Offline.tsx'
import Search from './pages/SearchLazy.tsx'
import { resumeLastPage } from './lastPage.ts'
import { initViewMode } from './viewMode.ts'
import './index.css'

// Installed app launches at /?resume: reopen the last viewed page.
resumeLastPage()
initViewMode()

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((e) => {
      console.error('Service worker registration failed:', e)
    })
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="about-this-mirror" element={<AboutThisMirror />} />
          <Route path="faq" element={<Faq />} />
          <Route path="archive" element={<Archive />} />
          <Route path="feedthegoose" element={<FeedTheGoose />} />
          <Route path="random" element={<RandomStrip />} />
          <Route path="offline" element={<Offline />} />
          <Route path="secretarchives/how" element={<MissingSecretArchive />} />
          <Route
            path="search"
            element={
              <Suspense fallback={<div id="pages_container">Loading search...</div>}>
                <Search />
              </Suspense>
            }
          />
          <Route path="*" element={<ComicStrip />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

'use client';
import { useState, useEffect } from 'react';
import CustomCursor  from '@/components/CustomCursor';
import BackToTop     from '@/components/BackToTop';
import Loader        from '@/components/Loader';
import TopBar        from '@/components/TopBar';
import SideNav       from '@/components/SideNav';
import Hero          from '@/components/Hero';
import OriginStory   from '@/components/OriginStory';
import Skills        from '@/components/Skills';
import Services      from '@/components/Services';
import Achievements  from '@/components/Achievements';
import Chronicles    from '@/components/Chronicles';
import Launchpad     from '@/components/Launchpad';
import PingMe        from '@/components/PingMe';
import Footer        from '@/components/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = '';
    }, 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <CustomCursor />
      {loading && <Loader />}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.8s ease 0.2s' }}>
        <TopBar />
        <SideNav />
        <main>
          <Hero />
          <OriginStory />
          <Skills />
          <Services />
          <Achievements />
          <Chronicles />
          <Launchpad />
          <PingMe />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
}

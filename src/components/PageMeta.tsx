import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useLanguage, type BiText } from '../i18n/LanguageContext';

interface PageMetaProps {
  title: BiText;
  description: BiText;
}

export const PageMeta: React.FC<PageMetaProps> = ({ title, description }) => {
  const { lang, tr } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const pageTitle = tr(title);
    const pageDesc = tr(description);
    document.title = pageTitle;

    const setMeta = (selector: string, content: string, attr = 'content') => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, content);
    };

    setMeta('meta[name="description"]', pageDesc);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDesc);
    setMeta('meta[property="og:url"]', `${siteConfig.siteUrl}${pathname}`);
    setMeta('meta[property="og:locale"]', lang === 'ar' ? 'ar_EG' : 'en_US');
    setMeta('link[rel="canonical"]', `${siteConfig.siteUrl}${pathname}`, 'href');
  }, [lang, pathname, title, description, tr]);

  return null;
};

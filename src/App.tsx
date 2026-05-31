/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";
import React, { useState, useEffect } from 'react';
import { Renderer } from './templates/template_prestige';
import { mockTenantData } from './core/mock/tenant.mock';
import { TenantViewModel } from './core/viewmodels/tenant.viewmodel';

export default function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [schoolData] = useState<TenantViewModel>(mockTenantData);

  // Hook into router pushes
  useEffect(() => {
    const handleNav = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setCurrentPath(customEvent.detail);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('app-navigation', handleNav);
    return () => window.removeEventListener('app-navigation', handleNav);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col font-sans selection:bg-[#C9A84C] selection:text-slate-900">
      {/* Main Template renderer viewport frame container */}
      <div className="bg-[#FAF8F4] flex-grow relative">
        <Renderer data={schoolData} path={currentPath} />
      </div>
    </div>
  );
}

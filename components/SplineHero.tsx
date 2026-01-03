import React from 'react';
import Spline from '@splinetool/react-spline';

export default function SplineHero() {
  return (
    <div className="w-full h-full bg-gray-100 relative group">
      {/* Overlay to catch interactions if needed, or allow pass-through */}
      <Spline scene="https://prod.spline.design/FqgJAhm9sNsFlcQB/scene.splinecode" />
      
      {/* Fallback visual if Spline fails or loads slowly (though Suspense handles loading) */}
      <div className="absolute inset-0 flex items-center justify-center bg-pink-200 -z-10">
         <span className="font-display text-2xl text-pink-500">Interactive 3D Loading...</span>
      </div>
    </div>
  );
}
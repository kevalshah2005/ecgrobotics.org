import React, { Suspense, lazy } from 'react';
import './Shared10195.css';

// Only pulls in three.js when a .glb model is actually set.
const GlbModel10195 = lazy(() => import('./GlbModel10195'));

/*
 * Robot CAD slot.
 *   onshapeUrl → embedded Onshape viewer
 *   modelFile  → interactive 3D .glb (drag to rotate, scroll to zoom)
 *   image      → static render
 *   none       → "CAD coming soon" placeholder
 */
const CadViewer10195 = ({ onshapeUrl, modelFile, image, name }) => {
  if (onshapeUrl) {
    return (
      <div className="cad-frame-10195">
        <iframe
          src={onshapeUrl}
          title={`${name || 'Robot'} CAD`}
          className="cad-iframe-10195"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  if (modelFile) {
    return (
      <div className="cad-frame-10195">
        <Suspense fallback={<div className="cad-empty-10195"><p>Loading 3D model…</p></div>}>
          <GlbModel10195 src={modelFile} />
        </Suspense>
        <span className="cad-hint-10195">Drag to rotate · Scroll to zoom</span>
      </div>
    );
  }

  if (image) {
    return (
      <div className="cad-frame-10195">
        <img src={image} alt={`${name || 'Robot'} CAD render`} className="cad-image-10195" />
      </div>
    );
  }

  return (
    <div className="cad-frame-10195 cad-empty-10195">
      <div className="cad-grid-bg-10195" aria-hidden="true" />
      <div className="cad-empty-inner-10195">
        <span className="cad-empty-icon-10195" aria-hidden="true">⚙️</span>
        <h3>Robot CAD coming soon</h3>
        <p>Our robot is being designed right now. Check back for an interactive 3D model.</p>
      </div>
    </div>
  );
};

export default CadViewer10195;

'use client';

// ============================================================
// SuccessModal — Client Component
// ============================================================

import React from 'react';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SuccessModal({ open, onClose }: SuccessModalProps): React.JSX.Element {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      keepMounted
      aria-describedby="success-dialog-description"
      sx={{
        '& .MuiDialog-paper': {
          background: '#111827',
          border: '1px solid rgba(16,185,129,0.3)',
          borderRadius: '20px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(16,185,129,0.1)',
          maxWidth: '480px',
          width: '100%',
          overflow: 'hidden',
        }
      }}
    >
      <div style={{ position: 'relative', padding: '48px 32px', textAlign: 'center' }}>
        
        {/* Ambient glow */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: 200, height: 200, background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
          filter: 'blur(30px)', pointerEvents: 'none'
        }} aria-hidden="true" />

        {/* Check icon */}
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: 'rgba(16,185,129,0.1)',
          border: '2px solid rgba(16,185,129,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px', position: 'relative', zIndex: 1
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 style={{ margin: '0 0 12px', fontSize: '1.5rem', fontWeight: 800, color: '#F9FAFB', position: 'relative', zIndex: 1 }}>
          Request Received
        </h2>
        
        <p id="success-dialog-description" style={{ margin: '0 0 24px', fontSize: '0.9375rem', color: '#9CA3AF', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
          Your architecture diagnostic request has been securely processed. 
          A dedicated Daxoris Software senior architect will review your technical profile before the session.
        </p>

        <Button
          onClick={onClose}
          variant="contained"
          fullWidth
          sx={{
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            color: '#0B0F19', fontWeight: 700, padding: '12px', borderRadius: '10px', textTransform: 'none',
            fontSize: '1rem',
            '&:hover': { background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)' }
          }}
        >
          Return to Dashboard
        </Button>
      </div>
    </Dialog>
  );
}

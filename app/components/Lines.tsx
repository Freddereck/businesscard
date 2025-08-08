"use client";
import React from 'react';

export default function Lines() {
  return (
    <div className="fixed inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
    </div>
  );
} 
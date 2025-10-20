'use client';

import * as React from 'react';

import ResetPassword from '@/components/ResetPassword';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense>
      <ResetPassword />
    </Suspense>
  );
}

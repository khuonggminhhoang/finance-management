import TransactionClient from '@/components/client/TransactionClient';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TransactionClient />
    </Suspense>
  );
}

import { Loader2 } from 'lucide-react';
import { Suspense } from 'react';

import DriversComponent from '@/components/Dashboard/Drivers';

export default function DriversListPage() {
  return (
    <div className="container mx-auto py-6">
      <Suspense 
        fallback={
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        }
      >
        <DriversComponent />
      </Suspense>
    </div>
  );
}

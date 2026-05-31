import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div className="flex justify-center sm:items-center min-h-[100dvh] bg-gray-100 overflow-hidden">
      <div className="w-full max-w-[390px] h-[100dvh] sm:h-[844px] sm:max-h-[calc(100dvh-32px)] bg-[#F9F6F0] relative overflow-hidden shadow-2xl flex flex-col font-sans text-[#1F2523]">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}

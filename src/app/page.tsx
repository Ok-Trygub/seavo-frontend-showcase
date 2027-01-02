import Image from 'next/image';
import { LuAnchor } from 'react-icons/lu';

import LoginForm from '@/features/authentication/LoginForm/LoginForm';
import { guestAccount, loginImage } from '@/mockData/platform';
function LoginPage() {
  return (
    <main className="page-glow relative isolate flex min-h-dvh w-full">
      <div
        aria-hidden
        className="page-glow cabinet-ocean pointer-events-none fixed inset-0 -z-10 [mask-image:linear-gradient(to_left,black_30%,transparent_65%)]"
      />
      {loginImage && (
        <div className="relative hidden w-[57%] shrink-0 overflow-hidden lg:block">
          <Image
            src={loginImage}
            alt=""
            fill
            priority
            sizes="57vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
      )}
      <div className="flex flex-1 items-center justify-center px-4 pt-6 pb-18 sm:px-10">
        <div className="w-full max-w-[360px]">
          <header className="mb-5 text-center font-heading">
            {loginImage && (
              <div className="flex items-center justify-center gap-2.5 text-[20px] font-semibold tracking-[0.15em] lg:absolute lg:top-10 lg:left-10 lg:gap-3 lg:text-[24px] lg:text-white lg:drop-shadow-md">
                <span className="brand-gradient-diagonal grid size-9 place-items-center rounded-[10px] text-on-gradient lg:size-11 lg:rounded-xl">
                  <LuAnchor className="size-[21px] lg:size-[26px]" strokeWidth={1.65} aria-hidden />
                </span>
                SEAVO
              </div>
            )}
            <h1 className="mt-3 text-[clamp(23px,4vw,26px)] font-semibold text-accent tracking-tight lg:mt-0">
              Вітаємо в SEAVO
            </h1>
          </header>
          <div className="glass-card glass-edge rounded-[22px] border bg-card px-6 py-7 backdrop-blur-lg sm:px-7">
            <LoginForm guestAccount={guestAccount} />
          </div>
        </div>
      </div>
    </main>
  );
}
export default LoginPage;

import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { Header } from '../components/Header'

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="w-screen min-h-screen flex flex-col">
        <div className="w-[700px] max-w-[700px] mx-auto">
          <Header />
          <main className="w-[700px] pt-[140px]">
            <Outlet />
          </main>
        </div>
      </div>
      <TanStackRouterDevtools />
    </>
  ),
})
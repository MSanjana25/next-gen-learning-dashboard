import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";
import DashboardGrid from "@/components/DashboardGrid";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    throw new Error("Failed to load courses");
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gradient-to-br from-[#050816] via-[#0A1024] to-[#050816] text-white">
      
      {/* Desktop Sidebar */}
      <Sidebar />

      <main className="flex-1 p-4 md:p-8">

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-around bg-white/[0.05] backdrop-blur-xl rounded-2xl p-3 mb-6 border border-white/10">
          <span>🏠</span>
          <span>📚</span>
          <span>📊</span>
          <span>⚙️</span>
        </div>

        <DashboardGrid>

          {/* Hero Card */}
          <section className="md:col-span-2 rounded-3xl bg-gradient-to-br from-violet-700/70 via-purple-800/60 to-blue-700/60 backdrop-blur-xl border border-white/10 p-8 shadow-[0_0_40px_rgba(99,102,241,0.3)]">
            <p className="text-sm text-gray-300">
              Student Dashboard
            </p>

            <h1 className="mt-4 text-4xl md:text-5xl font-bold">
              Welcome Back 👋
            </h1>

            <p className="mt-4 text-gray-300 text-lg">
              You currently have {courses?.length} active courses in progress.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3">
              🔥
              <span className="font-medium">
                12 Day Streak
              </span>
            </div>
          </section>

          {/* Activity Card */}
          <section className="rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-6 shadow-[0_0_25px_rgba(59,130,246,0.12)]">
            <h2 className="text-xl font-semibold">
              Activity
            </h2>

            <div className="mt-6 grid grid-cols-5 gap-2">
              {[...Array(25)].map((_, i) => (
                <div
                  key={i}
                  className={`h-7 rounded-lg transition-all duration-300 ${
                    i % 3 === 0
                      ? "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.4)]"
                      : "bg-zinc-700"
                  }`}
                />
              ))}
            </div>
          </section>

          {/* Stats Card */}
          <section className="rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-6 shadow-[0_0_25px_rgba(59,130,246,0.12)]">
            <h2 className="text-xl font-semibold">
              Stats
            </h2>

            <p className="mt-6 text-5xl font-bold text-cyan-400">
              {courses?.length}
            </p>

            <p className="mt-2 text-gray-400">
              Active Courses
            </p>
          </section>

          {/* Dynamic Course Cards */}
          {courses?.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              iconName={course.icon_name}
            />
          ))}

        </DashboardGrid>
      </main>
    </div>
  );
}
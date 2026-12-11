import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ResourceCard } from './components/ResourceCard';
import { SITE_INFO, STUDY_RESOURCES, type ResourceCategory } from './data/resources';

type FilterOption = 'all' | ResourceCategory;

const COMPLETED_STORAGE_KEY = 'alevel_social_completed_ids_v1';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
      if (!saved) return [];
      const parsed: unknown = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [completedIds]);

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const counts = useMemo(() => {
    const tcas = STUDY_RESOURCES.filter((r) => r.category === 'tcas').length;
    const mockExam = STUDY_RESOURCES.filter((r) => r.category === 'mock-exam').length;
    return {
      all: STUDY_RESOURCES.length,
      tcas,
      mockExam,
    };
  }, []);

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return STUDY_RESOURCES.filter((item) => {
      const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.shortLabel.toLowerCase().includes(query) ||
        item.platform.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.domain.toLowerCase().includes(query)
      );
    });
  }, [activeFilter, searchQuery]);

  const resetFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111827]">
      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="border-b border-slate-200/90 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
          >
            A-Level สังคมศึกษา
          </a>

          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#resources"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              รายการติว
            </a>
            <a
              href="#subjects"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              สาระการเรียนรู้
            </a>
            <a
              href="#directory"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              ตารางลิงค์
            </a>
            <a
              href="#credits"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              แหล่งอ้างอิง
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={STUDY_RESOURCES[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#172554] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
            >
              <span>เริ่มติวชุดล่าสุด</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="max-w-4xl">
              <p className="text-xs sm:text-sm font-medium text-[#9A3412] tracking-wide">
                {SITE_INFO.teacher}
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                {SITE_INFO.school}
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                {SITE_INFO.affiliation}
              </p>

              <h1 className="mt-3 text-2xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.24] tracking-tight text-slate-900 text-balance">
                {SITE_INFO.appName}
              </h1>

              <p className="mt-4 max-w-2xl text-base sm:text-[17px] leading-relaxed text-slate-600">
                รวมชุดติวเข้มสาระศาสนา ศีลธรรม จริยธรรม และสาระเศรษฐศาสตร์ ผ่านข้อสอบจริง
                TCAST และแนวข้อสอบคัดสรร กดที่การ์ดของแต่ละหัวข้อเรื่องเพื่อเปิดไปยังหน้าเว็บอ้างอิงได้ทันที
              </p>
            </div>

            {/* Clean factual summary row (tabular numerals, unboxed typography) */}
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-100 pt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-10">
              <div>
                <dt className="text-xs font-medium text-slate-500">หัวข้อติวทั้งหมด</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
                  {STUDY_RESOURCES.length} รายการ
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">สาระวิชาหลัก</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  ศาสนาฯ &amp; เศรษฐศาสตร์
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">ความคืบหน้าการทบทวน</dt>
                <dd className="mt-1 text-lg font-semibold text-[#1E3A8A] tabular-nums">
                  {completedIds.length} / {STUDY_RESOURCES.length} ชุด
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Interactive Filter Toolbar & Cards Grid */}
        <section id="resources" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                หัวข้อเรื่องสำหรับติว A-Level
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                คลิกที่การ์ดแต่ละเรื่องเพื่อเปิดหน้าเว็บติวและสื่อการเรียนรู้ภายนอก
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Interactive Segmented Filter Control */}
              <div
                role="group"
                aria-label="กรองตามประเภทข้อสอบ"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 overflow-x-auto"
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  aria-pressed={activeFilter === 'all'}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    activeFilter === 'all'
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  ทั้งหมด ({counts.all})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('tcas')}
                  aria-pressed={activeFilter === 'tcas'}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    activeFilter === 'tcas'
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  ข้อสอบ TCAST ({counts.tcas})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('mock-exam')}
                  aria-pressed={activeFilter === 'mock-exam'}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    activeFilter === 'mock-exam'
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  แนวข้อสอบ A-Level ({counts.mockExam})
                </button>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาหัวข้อ..."
                  aria-label="ค้นหาหัวข้อติว"
                  className="min-h-[44px] w-full sm:w-56 rounded-lg border border-slate-200 bg-white pl-9 pr-8 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="ล้างคำค้นหา"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 2x2 Card Grid */}
          {filteredResources.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  isCompleted={completedIds.includes(resource.id)}
                  onToggleComplete={toggleCompleted}
                />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <p className="text-base font-medium text-slate-800">
                ไม่พบรายการติวที่ตรงกับคำค้นหา "{searchQuery}"
              </p>
              <p className="mt-1 text-sm text-slate-500">
                ลองเปลี่ยนตัวกรองหรือล้างคำค้นหาเพื่อดูรายการทั้งหมด
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white hover:bg-[#172554] transition-colors"
              >
                แสดงรายการทั้งหมด
              </button>
            </div>
          )}
        </section>

        {/* Subject Scope Overview */}
        <section
          id="subjects"
          className="border-t border-slate-200/80 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              ขอบเขตเนื้อหาที่ครอบคลุมทั้ง 4 ชุด
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              มุ่งเน้น 2 สาระสำคัญที่มีสัดส่วนคะแนนสูงในการสอบ A-Level สังคมศึกษา
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="border-t border-slate-200 pt-5">
                <p className="font-mono text-xs font-medium text-[#1E3A8A] tabular-nums">
                  01 · สาระศาสนา ศีลธรรม จริยธรรม
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  หลักธรรมและการวิเคราะห์สถานการณ์ทางศาสนา
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  ครอบคลุมพุทธประวัติ หลักธรรมสำคัญในพระพุทธศาสนา (อริยสัจ 4 ไตรสิกขา หลักกรรม
                  พรหมวิหาร 4) ศาสนสัมพันธ์ ศาสนพิธี และการประยุกต์หลักธรรมเพื่อแก้ไขปัญหาชีวิตและสังคม
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <p className="font-mono text-xs font-medium text-[#1E3A8A] tabular-nums">
                  02 · สาระเศรษฐศาสตร์
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  กลไกราคา เศรษฐศาสตร์จุลภาค และมหภาค
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  ครอบคลุมอุปสงค์ อุปทาน ดุลยภาพตลาด กลไกราคา สถาบันการเงิน นโยบายการเงินและการคลัง
                  รายได้ประชาชาติ เงินเฟ้อ-เงินฝืด รวมถึงระบบเศรษฐกิจและการค้าระหว่างประเทศ
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Reference Directory Table */}
        <section id="directory" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                ตารางสรุปลิงค์อ้างอิงทั้งหมด
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                รายการอ้างอิงตามลำดับเอกสารต้นฉบับ สามารถกดเปิดลิงค์ได้จากตารางนี้เช่นกัน
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                <tr>
                  <th scope="col" className="px-5 py-3.5 w-16">
                    ที่
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    รายการ
                  </th>
                  <th scope="col" className="px-5 py-3.5 hidden sm:table-cell">
                    แพลตฟอร์ม
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    ลิงค์อ้างอิง
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STUDY_RESOURCES.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-500 tabular-nums align-top">
                      {item.index}
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1E3A8A] hover:underline underline-offset-4"
                      >
                        {item.title}
                      </a>
                      <div className="mt-1 font-mono text-xs text-slate-400 break-all sm:hidden">
                        {item.url}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600 whitespace-nowrap hidden sm:table-cell">
                      {item.platform}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline underline-offset-4"
                      >
                        <span>เปิดเว็บ</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Reference Note & Institutional Footer */}
      <footer id="credits" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200/90 bg-[#F7F8FA] p-5 sm:p-6">
            <h2 className="text-xs font-semibold tracking-wide text-slate-500">
              หมายเหตุและแหล่งอ้างอิง
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {SITE_INFO.referenceNote}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              สามารถสั่งซื้อหนังสือดังกล่าวได้จากร้านหนังสือชั้นนำทั่วประเทศ หรือ ร้านค้าออนไลน์ เช่น{' '}
              <a
                href="https://s.shopee.co.th/5LEA1YhmDm?share_channel_code=5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#1E3A8A] underline decoration-[#1E3A8A]/40 underline-offset-4 hover:text-[#172554] hover:decoration-[#172554] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
              >
                <span>shopee</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-slate-700">{SITE_INFO.appName}</p>
            <p>
              {SITE_INFO.school} · {SITE_INFO.affiliation}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

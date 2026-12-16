import { useEffect, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { AuthReturnRedirect } from "@/components/AuthReturnRedirect";
import { RequireAdmin } from "@/components/auth/RequireAdmin";
import { MiniPlayerProvider } from "@/contexts/MiniPlayerContext";
import { PopupQueueProvider } from "@/contexts/PopupQueueContext";
import { MainLayout } from "@/components/layout";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { RouteBoundary } from "@/components/common/RouteBoundary";
import { installGlobalErrorHandlers } from "@/lib/errors/logger";
import { beginHistorySession } from '@/lib/watchHistoryReset';

installGlobalErrorHandlers();
import { WelcomePopup } from "@/components/WelcomePopup";
import { DownloadRemovedNotice } from "@/components/notices/DownloadRemovedNotice";
import { FloatingTelegramButton } from "@/components/FloatingTelegramButton";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { MiniPlayer } from "@/components/video/MiniPlayer";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { useNetworkSpeed } from "@/hooks/useNetworkSpeed";
import { useBackgroundSync } from "@/hooks/useBackgroundSync";
import { useAutoVideoScan } from "@/hooks/useAutoVideoScan";
import { AccessBanner, fetchTokenAccessFromDB } from "@/components/AccessBanner";
import { TokenExpiredGlobalPopup } from "@/components/TokenExpiredGlobalPopup";
import { AdminTrialPopup } from "@/components/AdminTrialPopup";
import { BanGuard } from "@/components/BanGuard";
import { installRoutePrefetch } from "@/lib/routePrefetch";
import { AntiPiracyShield } from "@/components/security/AntiPiracyShield";
import { TurnstileGate } from "@/components/security/TurnstileGate";
import { PinLockGate } from "@/components/security/PinLockGate";
import { IdleMount } from "@/components/common/IdleMount";


// Critical pages loaded eagerly for instant navigation
import { WinterSnowfallHost } from "@/components/layout/WinterSnowfall";
import Index from "./pages/Index";
import Auth from "./pages/Auth";

// Lazy loaded pages — only downloaded when the user navigates to them
const TokenVerify = lazy(() => import("./pages/TokenVerify"));
const UnlockAccess = lazy(() => import("./pages/UnlockAccess"));
const Browse = lazy(() => import("./pages/Browse"));
const Developers = lazy(() => import("./pages/Developers"));
const AnimeDetail = lazy(() => import("./pages/AnimeDetail"));
const Watch = lazy(() => import("./pages/Watch"));
const Favorites = lazy(() => import("./pages/Favorites"));
const History = lazy(() => import("./pages/History"));
const Upload = lazy(() => import("./pages/Upload"));
const UploadAnimeEdit = lazy(() => import("./pages/UploadAnimeEdit"));
const EpisodeEdit = lazy(() => import("./pages/EpisodeEdit"));
const Admin = lazy(() => import("./pages/Admin"));
const Settings = lazy(() => import("./pages/Settings"));
const Profile = lazy(() => import("./pages/Profile"));
const GlobalChat = lazy(() => import("./pages/GlobalChat"));
const ChatHistory = lazy(() => import("./pages/ChatHistory"));
const ChatRules = lazy(() => import("./pages/ChatRules"));
const UserStats = lazy(() => import("./pages/UserStats"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ExternalPlayer = lazy(() => import("./pages/ExternalPlayer"));
const EmbedPlayer = lazy(() => import("./pages/EmbedPlayer"));
const AnimeSlugRedirect = lazy(() => import("./pages/AnimeSlugRedirect"));
const LatestSeriesPage = lazy(() => import("./pages/LatestSeriesPage"));
const LatestEpisodesPage = lazy(() => import("./pages/LatestEpisodesPage"));
const LatestMoviesPage = lazy(() => import("./pages/LatestMoviesPage"));
const PendingUploadPage = lazy(() => import("./pages/PendingUploadPage"));
const CrunchyPage = lazy(() => import("./pages/CrunchyPage"));
const MuseINPage = lazy(() => import("./pages/MuseINPage"));
const EngDubPage = lazy(() => import("./pages/EngDubPage"));
const SubOnlyPage = lazy(() => import("./pages/SubOnlyPage"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Schedule = lazy(() => import("./pages/Schedule"));
const UpcomingPage = lazy(() => import("./pages/UpcomingPage"));
const ReleaseNotes = lazy(() => import("./pages/ReleaseNotes"));
const EmbedSlugPlayer = lazy(() => import("./pages/EmbedSlugPlayer"));
const MinimalEmbedPage = lazy(() => import("./pages/MinimalEmbedPage"));
const Welcome = lazy(() => import("./pages/Welcome"));
const QaCheck = lazy(() => import("./pages/QaCheck"));
const Downloads = lazy(() => import("./pages/Downloads"));
const WatchList = lazy(() => import("./pages/WatchList"));
const Notifications = lazy(() => import("./pages/Notifications"));
const Notices = lazy(() => import("./pages/Notices"));
const ShadowArise = lazy(() => import("./pages/ShadowArise"));
const SiteHealth = lazy(() => import("./pages/SiteHealth"));
const AdminFeaturedLineup = lazy(() => import("./pages/AdminFeaturedLineup"));
const AdminPartners = lazy(() => import("./pages/AdminPartners"));
const ClonePlatform = lazy(() => import("./pages/ClonePlatform"));
const RootSlugRouter = lazy(() => import("./pages/RootSlugRouter"));
const TokenEmbedPlayer = lazy(() => import("./pages/TokenEmbedPlayer"));
const ShadowPlayerV2 = lazy(() => import("./pages/ShadowPlayerV2"));
const ShadowHome = lazy(() => import("./pages/ShadowHome"));
const SharePage = lazy(() => import("./pages/SharePage"));
const ContinueWatchingAll = lazy(() => import("./pages/ContinueWatchingAll"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// Minimal loading fallback
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

// Network speed test component that runs on app load
function NetworkSpeedInitializer() {
  const { downloadSpeed, recommendedQuality, isSlowNetwork, isTesting } = useNetworkSpeed();
  
  useEffect(() => {
    if (!isTesting && downloadSpeed > 0) {
      console.log(`Network speed test complete: ${downloadSpeed} Mbps, recommended quality: ${recommendedQuality}`);
      if (isSlowNetwork) {
        console.log('Slow network detected, video will start at lower quality');
      }
    }
  }, [downloadSpeed, recommendedQuality, isSlowNetwork, isTesting]);
  
  return null;
}

// Background sync component that runs within AuthProvider context
function BackgroundSyncInitializer() {
  const { isSyncing, newEpisodes, lastSyncTime } = useBackgroundSync();
  
  useEffect(() => {
    if (newEpisodes.length > 0) {
      console.log(`Background sync found ${newEpisodes.length} new episodes`);
    }
  }, [newEpisodes]);
  
  return null;
}

// Auto video scan + auto-start converter component
function AutoVideoScanInitializer() {
  const { hasScanned, scanResult } = useAutoVideoScan();
  
  useEffect(() => {
    if (hasScanned && scanResult && scanResult.created > 0) {
      console.log(`[AutoVideoScan] Queued ${scanResult.created} new videos for iOS conversion`);
    }
  }, [hasScanned, scanResult]);
  
  return null;
}

// DB-authoritative token access validation on every app load
function TokenAccessSyncInitializer() {
  useEffect(() => {
    fetchTokenAccessFromDB().then((result) => {
      const hadLocalAccess = !!localStorage.getItem('unlock_token_expires') &&
        Date.now() < parseInt(localStorage.getItem('unlock_token_expires') || '0', 10);

      if (result.hasAccess && !hadLocalAccess) {
        import('sonner').then(({ toast }) => {
          toast.success('Access synced from your account', {
            description: 'Your token access was restored automatically.',
            duration: 4000,
          });
        });
      }
    });
  }, []);
  return null;
}

function RoutePrefetchInitializer() {
  useEffect(() => {
    // Hover/touch prefetch — chunks load before the user clicks.
    installRoutePrefetch();
  }, []);
  return null;
}

function ScrollRecoveryInitializer() {
  const location = useLocation();

  useEffect(() => {
    beginHistorySession();
    const frame = window.requestAnimationFrame(() => {
      const hasActiveOverlay = Boolean(
        document.querySelector('[role="dialog"][data-state="open"], [data-scroll-lock="active"]')
      );

      if (!hasActiveOverlay) {
        document.documentElement.classList.remove('scroll-locked');
        document.body.classList.remove('scroll-locked');
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        document.body.style.position = '';
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <MiniPlayerProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <WinterSnowfallHost />
            <PopupQueueProvider>
              {/* Global overlays/initializers are non-essential: if any of them
                  crash, they disappear silently instead of blanking the app. */}
              <ErrorBoundary silent label="global-overlays">
                <TurnstileGate />
                <PinLockGate />
                <ScrollRecoveryInitializer />
                <ScrollToTop />
                {/* Stable top slot: always present so the navbar geometry can
                    never depend on async token/premium state. */}
                <div className="app-top-slot">
                  <AccessBanner />
                </div>
                {/* Everything below is non-critical for first paint — it mounts
                    once the browser goes idle, so the first screen renders
                    noticeably faster on iOS, Android and desktop. */}
                <IdleMount>
                  <AntiPiracyShield mode="soft" />
                  <BanGuard />
                  <TokenExpiredGlobalPopup />
                  <AdminTrialPopup />
                  <OfflineIndicator />
                  <WelcomePopup />
                  <DownloadRemovedNotice />
                  <FloatingTelegramButton />
                  <MiniPlayer />
                  <PWAInstallPrompt />
                  <NetworkSpeedInitializer />
                  <BackgroundSyncInitializer />
                  <AutoVideoScanInitializer />
                  <TokenAccessSyncInitializer />
                  <RoutePrefetchInitializer />
                </IdleMount>
              </ErrorBoundary>

              <RouteBoundary>
              <Suspense fallback={<PageLoader />}>
                <AuthReturnRedirect />
                <Routes>
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/verify" element={<TokenVerify />} />
                  <Route path="/secure-verify" element={<TokenVerify />} />
                  <Route path="/unlock/:token" element={<UnlockAccess />} />
                  <Route path="/external-player" element={<ExternalPlayer />} />
                  <Route path="/embed/:episodeId" element={<EmbedPlayer />} />
                  <Route path="/embed/:animeSlug/:seasonSlug/:episodeSlug" element={<MinimalEmbedPage />} />
                  <Route path="/embed/:animeSlug/:episodeSlug" element={<EmbedSlugPlayer />} />
                  <Route path="/welcome" element={<Welcome />} />
                  <Route path="/404" element={<NotFound />} />
                  <Route path="/qa-check" element={<QaCheck />} />
                  <Route path="/Shadow-Arise" element={<ShadowArise />} />
                  <Route path="/e/:token" element={<TokenEmbedPlayer />} />
                  <Route path="/s2/:episodeId" element={<ShadowPlayerV2 />} />
                  <Route path="/s2-home" element={<ShadowHome />} />
                  <Route path="/:slug" element={<RootSlugRouter />} />
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<Index />} />
                    <Route path="/browse" element={<Browse />} />
                    <Route path="/latest-series" element={<LatestSeriesPage />} />
                    <Route path="/latest-episodes" element={<LatestEpisodesPage />} />
                    <Route path="/latest-movies" element={<LatestMoviesPage />} />
                    <Route path="/pending-upload" element={<PendingUploadPage />} />
                    <Route path="/crunchy" element={<CrunchyPage />} />
                    <Route path="/musein" element={<MuseINPage />} />
                    <Route path="/eng-dub" element={<EngDubPage />} />
                    <Route path="/sub-only" element={<SubOnlyPage />} />
                    <Route path="/schedule" element={<Schedule />} />
                    <Route path="/upcoming" element={<UpcomingPage />} />
                    <Route path="/release-notes" element={<ReleaseNotes />} />
                    <Route path="/developers" element={<Developers />} />
                    <Route path="/anime/:id" element={<AnimeDetail />} />
                    <Route path="/watch/:episodeId" element={<Watch />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/continue-watching" element={<ContinueWatchingAll />} />
                    <Route path="/share/:token" element={<SharePage />} />
                    <Route path="/upload" element={<Upload />} />
                    <Route path="/upload/anime/:animeId" element={<UploadAnimeEdit />} />
                    <Route path="/upload/anime/:animeId/episode/:episodeId/edit" element={<EpisodeEdit />} />
                    <Route path="/admin" element={<RequireAdmin><Admin /></RequireAdmin>} />
                    <Route path="/admin/site-health" element={<RequireAdmin><SiteHealth /></RequireAdmin>} />
                    <Route path="/admin/featured" element={<RequireAdmin><AdminFeaturedLineup /></RequireAdmin>} />
                    <Route path="/admin/partners" element={<RequireAdmin><AdminPartners /></RequireAdmin>} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/global-chat" element={<GlobalChat />} />
                    <Route path="/chat-rules" element={<ChatRules />} />
                    <Route path="/chat-history" element={<RequireAdmin><ChatHistory /></RequireAdmin>} />
                    <Route path="/stats" element={<UserStats />} />
                    <Route path="/downloads" element={<Downloads />} />
                    <Route path="/watchlist" element={<WatchList />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/notices" element={<Notices />} />
                    <Route path="/flox/*" element={<Navigate to="/" replace />} />
                    <Route path="/:animeSlug/:episodeSlug" element={<AnimeSlugRedirect />} />
                    <Route path="/:animeSlug" element={<AnimeSlugRedirect />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              </RouteBoundary>
            </PopupQueueProvider>
          </BrowserRouter>
        </TooltipProvider>
      </MiniPlayerProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

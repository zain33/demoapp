import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import StickyContact from "./components/StickyContact";
import QuoteForm from "./components/QuoteForm";
import { LANDING_PAGES, LandingHeader, LandingFooter } from "./components/LandingChrome";
import { installLinkTracking } from "./lib/analytics";
import { QUOTE_FORM_EXCLUDED, serviceForPath } from "./data/leadConfig";
import { guidePages } from "./data/guidePages";
import redirects from "./data/redirects.json";
import CostCalculator from "./pages/CostCalculator";
import RequirementsChecklist from "./pages/RequirementsChecklist";
import EcommerceDevelopmentServices from './pages/EcommerceDevelopmentServices';
import AspnetCoreDevelopmentServices from './pages/asp-net-core-development-services';


import WordPressDevelopmentServices from "./pages/WordPressDevelopmentServices";
import CustomBusinessAutomationSolutions from "./pages/CustomBusinessAutomationSolutions";

import AuthorPage from "./pages/AuthorPage";
import { RelatedReading } from "./components/RelatedReading";

// Lazy loaded pages - each page loads only when visited
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Projects = lazy(() => import("./pages/Projects"));
const Blog = lazy(() => import("./pages/Blog"));
const Contact = lazy(() => import("./pages/Contact"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const TermsofServices = lazy(() => import("./components/TermsofServices"));
const CustomSoftwareDevelopment = lazy(
	() => import("./pages/CustomSoftwareDevelopment"),
);
const WebsiteDevelopmentServices = lazy(
	() => import("./pages/WebsiteDevelopmentServices"),
);
const DigitalMarketingServices = lazy(
	() => import("./pages/Digitalmarketingservices"),
);
const QllmDocsPage = lazy(() => import("./pages/QllmDocsPage"));
const ApiDevelopmentServices = lazy(
	() => import("./pages/ApiDevelopmentServices"),
);
const HireDotnetDevelopers = lazy(() => import("./pages/HireDotnetDevelopers"));
const MobileAppDevelopment = lazy(() => import("./pages/MobileAppDevelopment"));
const OutsourceSoftwareDevelopment = lazy(
	() => import("./pages/OutsourceSoftwareDevelopment"),
);
const AiPoweredSoftware = lazy(() => import("./pages/AiPoweredSoftware"));
const HireReactDevelopers = lazy(() => import("./pages/HireReactDevelopers"));
const HireAngularDevelopers = lazy(
	() => import("./pages/HireAngularDevelopers"),
);
const HealthcareSoftware = lazy(() => import("./pages/HealthcareSoftware"));
const EducationSoftware = lazy(() => import("./pages/EducationSoftware"));
const LegacyModernization = lazy(() => import("./pages/LegacyModernization"));
const WebAppDevelopment = lazy(() => import("./pages/WebAppDevelopment"));


const RealEstateSoftware = lazy(() => import("./pages/RealEstateSoftware"));
const FinanceManagementSystem = lazy(
	() => import("./pages/FinanceManagementSystem"),
);
const GuestPostPage = lazy(
	() => import("./pages/GuestPostPage"),
);
const PakistanWorkflowSoftware = lazy(() => import("./pages/PakistanWorkflowSoftware"));
const InventorySoftwareUae = lazy(() => import("./pages/InventorySoftwareUae"));
const GuidePage = lazy(() => import("./pages/GuidePage"));
const NotFound = lazy(() => import("./pages/NotFound"));
import "./styles/global.css";
import "./App.css";
import { HelmetProvider } from "react-helmet-async";

/* Merged URLs (SEO plan P2). The server answers with a real 301 from
   web.config; these client routes only cover in-app navigation. */
const activeMerges = redirects.merges.filter((m) => m.enabled);
const mergedPaths = new Set(activeMerges.map((m) => m.from));

const BORDERLESS_SERVICE_PATHS = new Set([
	"/custom-software-development-services",
	"/dotnet-upgrade-services",
	"/dotnet-maintenance-support-services",
	"/web-application-development-services",
	"/website-development-services",
	"/mobile-app-development",
	"/api-development-services",
	"/fbr-digital-invoicing-integration",
	"/software-house-in-gujrat",
	"/whatsapp-marketing-services-pakistan",
	"/real-estate-lead-generation-pakistan",
]);

/* Inline quote form above the footer on every page except the excluded ones. */
function SiteQuoteForm() {
	const { pathname } = useLocation();
	if (QUOTE_FORM_EXCLUDED.includes(pathname.replace(/(.)\/$/, "$1")) || mergedPaths.has(pathname)) return null;
	return (
		<QuoteForm
			key={pathname}
			service={serviceForPath(pathname)}
			borderless={BORDERLESS_SERVICE_PATHS.has(pathname)}
		/>
	);
}

/* Landing pages swap the site menu, footer and floating buttons for a slim header and footer. */
function PageHeader() {
	const page = LANDING_PAGES[useLocation().pathname.replace(/\/$/, "")];
	return page ? <LandingHeader page={page} /> : <Header />;
}

function PageFooter() {
	if (LANDING_PAGES[useLocation().pathname.replace(/\/$/, "")]) return <LandingFooter />;
	return (
		<>
			<Footer />
			<div>
				<StickyContact />
				<ChatBot />
			</div>
		</>
	);
}

function App() {
	useEffect(() => {
		installLinkTracking();
	}, []);

	return (
		<HelmetProvider>
			<BrowserRouter>
				<div className="App">
					<PageHeader />
					<ScrollToTop />
					<Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
						<Routes>
							{activeMerges
								.filter((m) => !m.from.startsWith("/blog/"))
								.map((m) => (
									<Route key={m.from} path={m.from} element={<Navigate to={m.to} replace />} />
								))}
							{guidePages.map((page) => (
								<Route key={page.path} path={page.path} element={<GuidePage page={page} />} />
							))}
							<Route path="/" element={<Home />} />
							<Route path="/about" element={<About />} />
							<Route path="/services" element={<Services />} />
							<Route path="/projects" element={<Projects />} />
							<Route path="/projects/:slug" element={<ProjectDetails />} />
							<Route path="/privacy-policy" element={<PrivacyPolicy />} />
							<Route path="/terms-of-services" element={<TermsofServices />} />
							<Route path="/blog" element={<Blog />} />
							<Route path="/contact" element={<Contact />} />
							<Route path="/blog/:slug" element={<BlogArticle />} />
							<Route
								path="/custom-software-development-services"
								element={
									<>
										<CustomSoftwareDevelopment />
										<RelatedReading servicePath="/custom-software-development-services" />
									</>
								}
							/>
							<Route
								path="/website-development-services"
								element={<WebsiteDevelopmentServices />}
							/>
							<Route
								path="/digital-marketing-services"
								element={<DigitalMarketingServices />}
							/>
							<Route
								path="/ai-document-management-software"
								element={<QllmDocsPage />}
							/>
							<Route
								path="/document-controller-software"
								element={<Navigate to="/ai-document-management-software" replace />}
							/>
							<Route
								path="/qllmdocs"
								element={<Navigate to="/ai-document-management-software" replace />}
							/>
							<Route
								path="/api-development-services"
								element={
									<>
										<ApiDevelopmentServices />
										<RelatedReading servicePath="/api-development-services" />
									</>
								}
							/>
							<Route
								path="/hire-dotnet-developers-pakistan"
								element={
									<>
										<HireDotnetDevelopers />
										<RelatedReading servicePath="/hire-dotnet-developers-pakistan" />
									</>
								}
							/>
							<Route
								path="/mobile-app-development"
								element={
									<>
										<MobileAppDevelopment />
										<RelatedReading servicePath="/mobile-app-development" />
									</>
								}
							/>
							<Route
								path="/outsource-software-development-to-pakistan"
								element={
									<>
										<OutsourceSoftwareDevelopment />
										<RelatedReading servicePath="/outsource-software-development-to-pakistan" />
									</>
								}
							/>
							<Route
								path="/ai-powered-software-solutions"
								element={
									<>
										<AiPoweredSoftware />
										<RelatedReading servicePath="/ai-powered-software-solutions" />
									</>
								}
							/>
							<Route
								path="/hire-react-developers-pakistan"
								element={<HireReactDevelopers />}
							/>
							<Route
								path="/hire-angular-developers-pakistan"
								element={<HireAngularDevelopers />}
							/>
							<Route
								path="/healthcare-software-development-pakistan"
								element={<HealthcareSoftware />}
							/>
							<Route
								path="/education-software-development-pakistan"
								element={
									<>
										<EducationSoftware />
										<RelatedReading servicePath="/education-software-development-pakistan" />
									</>
								}
							/>
							<Route
								path="/legacy-system-modernization-services"
								element={
									<>
										<LegacyModernization />
										<RelatedReading servicePath="/legacy-system-modernization-services" />
									</>
								}
							/>
							<Route
								path="/web-application-development-services"
								element={
									<>
										<WebAppDevelopment />
										<RelatedReading servicePath="/web-application-development-services" />
									</>
								}
							/>
							<Route
								path="/real-estate-software-development"
								element={<RealEstateSoftware />}
							/>
							<Route
								path="/finance-management-system"
								element={<FinanceManagementSystem />}
							/>
							<Route path="/write-for-us" element={<GuestPostPage />} />
							<Route path="/inventory-management-software-uae" element={<InventorySoftwareUae />} />
							<Route path="/payroll-software-development-pakistan" element={<PakistanWorkflowSoftware />} />
							<Route path="/inventory-management-software-pakistan" element={<PakistanWorkflowSoftware />} />
							<Route
								path="/software-development-cost-calculator"
								element={<CostCalculator />}
							/>
							<Route
								path="/software-project-requirements-checklist"
								element={<RequirementsChecklist />}
							/>
							<Route
								path="/ecommerce-development-services"
								element={<EcommerceDevelopmentServices />}
							/>
							<Route
								path="/asp-net-core-development-services"
								element={<AspnetCoreDevelopmentServices />}
							/>
							<Route
								path="/wordpress-development-services"
								element={<WordPressDevelopmentServices />}
							/>
							<Route
								path="/custom-business-automation-solutions"
								element={<CustomBusinessAutomationSolutions />}
							/>
							<Route path="/outsource-mobile-app-development-to-pakistan"
  element={<Navigate to="/outsource-software-development-to-pakistan" replace />} />
							<Route
	path="/mobile-app-development-cost-in-pakistan"
	element={<Navigate to="/blog/mobile-app-development-cost-in-pakistan" replace />}
/>
							<Route path="/author/:authorSlug" element={<AuthorPage />} />
							<Route path="*" element={<NotFound />} />
						</Routes>
						<SiteQuoteForm />
					</Suspense>
					<PageFooter />
				</div>
			</BrowserRouter>
		</HelmetProvider>
	);
}

export default App;

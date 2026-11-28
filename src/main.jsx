import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, CheckCircle2, ExternalLink, Instagram, Mail, MapPin, Menu, X, ShieldCheck, Sparkles, Lightbulb, Puzzle, RefreshCw, UsersRound, BriefcaseBusiness } from 'lucide-react';
import profilePhoto from './assets/Profile Safina.jpg';
import './styles.css';
import flyingGachaImage from './assets/project/flying gacha.jpg';
import pilihGachaImage from './assets/project/pilih gacha.jpg';
import applyCreditCardImage from './assets/project/apply credit card online.jpeg';
import mybcaSmartwatchImage from './assets/project/mybca on smartwatch.jpeg';
import btsBannerImage from './assets/project/bts banner.webp';
import lifestyleTiketImage from './assets/project/lifestyle tiket.png';
import gebyarHadiahImage from './assets/project/gebyar hadiah bca.jpeg';
import figmaLogo from './assets/tools-logo/figma.svg';
import postmanLogo from './assets/tools-logo/postman.svg';
import jiraLogo from './assets/tools-logo/Jira.svg';
import seleniumLogo from './assets/tools-logo/selenium.svg';
import microsoftLogo from './assets/tools-logo/microsoft.svg';
import mentoringCertificate from './assets/certificate/mentoring ux & scrum tim mico.jpg';
import workshopCertificate from './assets/certificate/workshop lisa.jpg';
import pelatihanMicoCertificate from './assets/certificate/Pelatihan Training Mico.jpg';
import personalHabitsCertificate from './assets/certificate/Building Personal Habbits.jpg';

const projects = [
	{
		number: '01',
		year: '2025',
		title: 'myBCA on Smartwatch',
		image: mybcaSmartwatchImage,
		url: 'https://www.bca.co.id/id/informasi/edukatips/2026/04/21/10/50/transaksi-makin-simpel-pakai-nfc-pay-di-mybca',
		tag: 'PRODUCT ANALYSIS',
		description: 'I tested the myBCA banking experience on smartwatches, including NFC Pay, QRIS, and cardless transactions.',
		problem: 'There is not much room on a watch screen, so every step and message needs to be easy to follow.',
		contribution: 'During UAT, I checked the flow and made sure the information stayed accurate and secure on Wear OS and Watch OS.',
		accent: 'lavender',
	},
	{
		number: '02',
		year: '2025',
		title: 'Flying Gacha BCA',
		image: flyingGachaImage,
		url: 'https://www.bca.co.id/id/Campaign/2026/gacha-berhadiah',
		tag: 'BUSINESS ANALYSIS',
		description: 'I tested a BCA campaign where customers collect points, join a game, and receive rewards.',
		problem: 'The campaign had several rules around eligibility, points, participation, and reward distribution.',
		contribution: 'I ran end-to-end scenarios, compared the results with the requirements, and worked with stakeholders when something did not match.',
		accent: 'mint',
	},
	{
		number: '03',
		year: '2025',
		title: 'Pilih Gacha BCA',
		image: pilihGachaImage,
		url: 'https://www.bca.co.id/id/Campaign/2026/gacha-berhadiah',
		tag: 'PRODUCT ANALYSIS',
		description: 'I tested a gamified customer journey built around points, eligibility, and reward selection.',
		problem: 'The game needed to feel simple for customers while keeping the points and rewards accurate.',
		contribution: 'I covered different customer journeys, checked the game rules against the requirements, and raised issues before release.',
		accent: 'peach',
	},
	{
		number: '04',
		year: '2024',
		title: 'Apply Credit Card Online',
		image: applyCreditCardImage,
		url: 'https://www.bca.co.id/en/informasi/edukatips/2024/11/05/10/09/Bikin-Kartu-Kredit-BCA-Bisa-di-myBCA-Ini-Syarat-dan-Caranya',
		tag: 'DIGITAL PRODUCT',
		description: 'I tested the digital credit-card application journey inside the myBCA mobile app.',
		problem: 'The application has many steps, and each validation and handoff has to work properly.',
		contribution: 'I handled end-to-end, regression, and UAT testing, then worked with analysts and developers to resolve issues.',
		accent: 'lavender',
	},
	{
		number: '05',
		year: '2026',
		title: 'VISA x BTS',
		image: btsBannerImage,
		url: 'https://promo.bca.co.id/id/all/2026/07/21/05/BTS',
		tag: 'PRODUCT EXPERIENCE',
		description: 'I reviewed the BCA promotion for the BTS WORLD TOUR “ARIRANG” in Jakarta.',
		problem: 'Customers should be able to find the promotion details quickly and understand what to do next.',
		contribution: 'I checked the main information and interactions from a customer’s point of view.',
		accent: 'peach',
	},
	{
		number: '06',
		year: '2023',
		title: 'BCA Mobile Lifestyle',
		image: lifestyleTiketImage,
		url: 'https://www.bca.co.id/id/informasi/Edukatips/2023/08/02/09/23/cara-mudah-beli-tiket-pesawat-di-fitur-lifestyle-bca-mobile',
		tag: 'CUSTOMER JOURNEY',
		description: 'I tested the flight-ticket purchase journey in BCA Mobile Lifestyle.',
		problem: 'Customers need clear steps and reliable information from searching for a flight through payment.',
		contribution: 'I walked through the customer flow and checked the important interactions along the way.',
		accent: 'mint',
	},
	{
		number: '07',
		year: '2025 — 2026',
		title: 'Gebyar Hadiah BCA',
		image: gebyarHadiahImage,
		url: 'https://www.bca.co.id/id/informasi/news-and-features/2026/02/23/12/44/pengumuman-penerima-hadiah-gebyar-hadiah-bca-periode-1-oktober-2025-31-januari-2026',
		tag: 'BUSINESS ANALYSIS',
		description: 'I worked on the Gebyar Hadiah BCA campaign and its prize-recipient announcement.',
		problem: 'Customers checking the results need the announcement and prize information to be clear and accurate.',
		contribution: 'I reviewed the experience and checked that the important information appeared consistently.',
		accent: 'peach',
	},
];

const projectYear = (year) => Number(year.split('—').pop().trim());
const projectsNewestFirst = [...projects].sort((a, b) => projectYear(b.year) - projectYear(a.year));

const indonesianProjects = {
	'01': { tag: 'ANALISIS PRODUK', description: 'Menganalisis pengalaman perbankan myBCA di smartwatch, termasuk NFC Pay, QRIS, dan transaksi tanpa kartu.', problem: 'Layar smartwatch sangat terbatas, sehingga setiap langkah dan pesan harus disampaikan dengan ringkas dan mudah dipahami.', contribution: 'Dalam proses UAT, saya menelusuri alur dan memastikan informasi tetap akurat serta aman di Wear OS dan Watch OS.' },
	'02': { tag: 'ANALISIS BISNIS', description: 'Menganalisis kampanye BCA yang melibatkan pengumpulan poin, partisipasi permainan, dan distribusi hadiah.', problem: 'Kampanye ini memiliki aturan yang saling berkaitan, mulai dari kelayakan nasabah hingga perhitungan poin dan pembagian hadiah.', contribution: 'Saya menyusun dan menjalankan skenario end-to-end, membandingkan hasil dengan requirement bisnis, serta membahas temuan bersama stakeholder.' },
	'03': { tag: 'ANALISIS PRODUK', description: 'Menganalisis customer journey dalam permainan yang melibatkan poin, kelayakan nasabah, dan pemilihan hadiah.', problem: 'Pengalaman bermain harus terasa sederhana, sementara perhitungan poin dan pilihan hadiah tetap mengikuti aturan kampanye.', contribution: 'Saya memetakan beberapa customer journey, memvalidasi aturan permainan, dan menyampaikan temuan sebelum rilis.' },
	'04': { tag: 'PRODUK DIGITAL', description: 'Menganalisis alur pengajuan kartu kredit digital di aplikasi myBCA.', problem: 'Proses pengajuan terdiri dari banyak tahap, sehingga validasi dan perpindahan antarproses harus konsisten.', contribution: 'Saya menangani pengujian end-to-end, regresi, dan UAT, lalu berkoordinasi dengan analis serta developer untuk menindaklanjuti temuan.' },
	'05': { tag: 'PENGALAMAN PRODUK', description: 'Meninjau pengalaman promosi BCA untuk BTS WORLD TOUR “ARIRANG” di Jakarta.', problem: 'Nasabah perlu menemukan informasi promosi dengan cepat dan memahami langkah yang harus dilakukan berikutnya.', contribution: 'Saya meninjau informasi utama dan interaksi dari sudut pandang nasabah.' },
	'06': { tag: 'CUSTOMER JOURNEY', description: 'Menganalisis proses pembelian tiket pesawat melalui fitur BCA Mobile Lifestyle.', problem: 'Customer journey perlu memiliki langkah yang jelas dan informasi yang konsisten sejak pencarian hingga pembayaran.', contribution: 'Saya menelusuri alur nasabah dan memeriksa titik-titik interaksi penting di sepanjang proses.' },
	'07': { tag: 'ANALISIS BISNIS', description: 'Mendukung pengalaman kampanye Gebyar Hadiah BCA dan pengumuman penerima hadiahnya.', problem: 'Nasabah membutuhkan informasi pemenang dan hadiah yang akurat, jelas, serta mudah ditemukan.', contribution: 'Saya meninjau pengalaman tersebut dan memastikan informasi penting tersampaikan secara konsisten.' },
};

const skills = ['Requirements analysis', 'User journey mapping', 'Process improvement', 'Stakeholder management', 'Cross-functional collaboration'];

const tools = ['Figma', 'Postman', 'Jira', 'Selenium', 'Microsoft'];
const toolLogos = {
	Figma: figmaLogo,
	Postman: postmanLogo,
	Jira: jiraLogo,
	Selenium: seleniumLogo,
	Microsoft: microsoftLogo,
};

const skillIcons = [Lightbulb, Puzzle, RefreshCw, UsersRound, BriefcaseBusiness];
const certificates = [
	{ title: 'Mentoring UX & Scrum — Tim Mico', idTitle: 'Mentoring UX & Scrum — Tim Mico', image: mentoringCertificate },
	{ title: 'Workshop — Lisa', idTitle: 'Workshop — Lisa', image: workshopCertificate },
	{ title: 'Training — Mico', idTitle: 'Pelatihan — Mico', image: pelatihanMicoCertificate },
	{ title: 'Building Personal Habits', idTitle: 'Membangun Kebiasaan Pribadi', image: personalHabitsCertificate },
];

function App() {
	const [open, setOpen] = useState(false);
	const [activeProject, setActiveProject] = useState(null);
	const [activeCertificate, setActiveCertificate] = useState(null);
	const [language, setLanguage] = useState('en');
	const isId = language === 'id';
	const localizedProjects = projectsNewestFirst.map((project) => (isId ? { ...project, ...indonesianProjects[project.number] } : project));
	const navLabels = isId ? { about: 'profil', projects: 'proyek', skills: 'keahlian', certifications: 'sertifikasi', contact: 'kontak' } : { about: 'about', projects: 'projects', skills: 'skills', certifications: 'certifications', contact: 'contact' };

	const toggleLanguage = (event) => {
		event.preventDefault();
		event.stopPropagation();
		setLanguage((currentLanguage) => (currentLanguage === 'en' ? 'id' : 'en'));
		setOpen(false);
	};

	const go = (id) => {
		document.getElementById(id)?.scrollIntoView({
			behavior: 'smooth',
		});

		setOpen(false);
	};

	return (
		<div className="site">
			<header className="nav">
				<button
					className="brand"
					onClick={() => go('home')}
					aria-label="Go home"
					data-aos="fade-down"
					data-aos-duration="700">
					S<span>.</span>
				</button>

				<nav
					className={open ? 'nav-links open' : 'nav-links'}
					data-aos="fade-down"
					data-aos-delay="100">
					{['about', 'projects', 'skills', 'certifications', 'contact'].map((item, index) => (
						<button
							key={item}
							onClick={() => go(item)}
							data-aos="fade-down"
							data-aos-delay={150 + index * 80}>
							{navLabels[item]}
						</button>
					))}

					<a
						href="mailto:Fina811@gmail.com"
						onClick={() => setOpen(false)}
						data-aos="fade-down"
						data-aos-delay="500">
						{isId ? 'Mari bicara' : 'Let’s talk'} ↗
					</a>
				</nav>

				<button
					className="menu-btn"
					onClick={() => setOpen(!open)}
					aria-label="Toggle navigation">
					{open ? <X size={22} /> : <Menu size={22} />}
				</button>

				<button type="button" className="language-toggle" onClick={toggleLanguage} aria-label={isId ? 'Switch to English' : 'Beralih ke Bahasa Indonesia'} aria-pressed={isId}>
					{isId ? 'EN' : 'ID'}
				</button>
			</header>

			<main>
				{/* HERO */}
				<section
					id="home"
					className="hero section">
					<div
						className="hero-copy"
						data-aos="fade-right"
						data-aos-duration="1000">
						<div
							className="eyebrow"
							data-aos="fade-up"
							data-aos-delay="100">
							<span className="dot" /> SAFINA KHAIRANI · {isId ? 'BISNIS DIGITAL · ANALISIS PRODUK & BISNIS' : 'DIGITAL BUSINESS · PRODUCT & BUSINESS ANALYSIS'}
						</div>

						<h1
							data-aos="fade-up"
							data-aos-delay="200">
							{isId ? 'Temui' : 'Meet your'}
							<br />
							<em>{isId ? 'mengurai masalah bisnis.' : 'business problem solver.'}</em>
						</h1>

						<p
							className="hero-lead"
							data-aos="fade-up"
							data-aos-delay="300">
							{isId ? 'Saya menerjemahkan kebutuhan bisnis menjadi pengalaman produk digital yang lebih baik.' : 'I connect business needs with digital product experiences.'}
						</p>

						<p
							className="hero-body"
							data-aos="fade-up"
							data-aos-delay="400">
							{isId ? 'Selama tiga tahun di perbankan digital, saya terlibat dalam penyusunan requirement, pemahaman customer journey, UAT, dan proses delivery. Pengalaman ini ingin saya kembangkan dalam peran Business Analyst atau Product Owner.' : 'I’m a digital banking professional with three years of experience across requirements, user journeys, UAT, and delivery. I’m now bringing that experience into Business Analyst and Product Owner opportunities.'}
						</p>

						<div
							className="hero-actions"
							data-aos="fade-up"
							data-aos-delay="500">
							<button
								className="primary"
								onClick={() => go('projects')}>
								{isId ? 'Lihat proyek saya' : 'Explore my work'} <ArrowUpRight size={17} />
							</button>

							<a
								className="secondary"
								href="#contact">
								{isId ? 'Hubungi saya' : 'Get in touch'} <Mail size={16} />
							</a>
						</div>
					</div>

					<div
						className="hero-card"
						data-aos="fade-left"
						data-aos-duration="1000"
						data-aos-delay="200">
						<div className="orbit orbit-one" />
						<div className="orbit orbit-two" />

						<div
							className="portrait-placeholder"
							data-aos="zoom-in"
							data-aos-delay="500">
							<img
								src={profilePhoto}
								alt="Safina Khairani"
							/>
						</div>

						<div
							className="floating-card top"
							data-aos="fade-down"
							data-aos-delay="700">
							<ShieldCheck size={18} />

							<div>
									<strong>Ready to ship</strong>
									<small>After a careful check</small>
							</div>
						</div>

						<div
							className="floating-card bottom"
							data-aos="fade-up"
							data-aos-delay="800">
							<Sparkles size={17} />

							<div>
									<strong>95%+ coverage</strong>
									<small>On major releases</small>
							</div>
						</div>

						<div
							className="hero-stamp"
							data-aos="zoom-in"
							data-aos-delay="900">
							THINK
							<br />
							BEYOND
							<br />
							<span>THE HAPPY PATH</span>
						</div>
					</div>
				</section>

				{/* ABOUT */}
				<section
					id="about"
					className="section about">
					<div
						className="section-label"
						data-aos="fade-up">
						01 / {isId ? 'TENTANG' : 'ABOUT'}
					</div>

					<div className="about-grid">
						<div
							data-aos="fade-right"
							data-aos-duration="900">
							<h2>
								{isId ? 'Kualitas bukan sekadar tahap akhir.' : 'Good quality is not a final step.'}
								<br />
								<em>{isId ? 'dibangun sejak awal.' : 'It’s a mindset.'}</em>
							</h2>
						</div>

						<div
							className="about-copy"
							data-aos="fade-left"
							data-aos-duration="900"
							data-aos-delay="150">
							<p>{isId ? 'Saya memulai dengan memahami tujuan bisnis, kebutuhan nasabah, dan konteks prosesnya. Dari sana, saya membantu merumuskan requirement, alur yang praktis, serta keputusan produk yang dapat dipertanggungjawabkan.' : 'My work starts with understanding what the business and the customer need. I then help turn that into clear requirements, practical flows, and better product decisions.'}</p>

							<p>{isId ? 'Latar belakang testing membentuk cara saya bekerja: mengajukan pertanyaan yang tepat sejak awal, menemukan celah proses, dan memastikan solusi yang dibangun tetap menjawab kebutuhan awal.' : 'My testing background helps me ask useful questions early, spot gaps in a process, and check that the final product matches the original goal.'}</p>

							<div className="principles">
								<div
									data-aos="fade-up"
									data-aos-delay="200">
									<b>01</b>
									<span>
										{isId ? 'Kreativitas' : 'Creativity'}
										<br />
										<small>{isId ? 'Menggali kebutuhan di balik masalah.' : 'Look past the first answer.'}</small>
									</span>
								</div>

								<div
									data-aos="fade-up"
									data-aos-delay="300">
									<b>02</b>
									<span>
										{isId ? 'Kolaborasi' : 'Collaboration'}
										<br />
										<small>{isId ? 'Menyatukan sudut pandang tim.' : 'Keep people aligned.'}</small>
									</span>
								</div>

								<div
									data-aos="fade-up"
									data-aos-delay="400">
									<b>03</b>
									<span>
										{isId ? 'Pola pikir berkembang' : 'Growth mindset'}
										<br />
										<small>{isId ? 'Belajar dari setiap iterasi.' : 'Keep improving the process.'}</small>
									</span>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* ALL PROJECTS */}
				<section
					id="projects"
					className="section all-projects">
					<div className="all-projects-heading">
						<div
							data-aos="fade-right"
							data-aos-duration="900">
							<div className="section-label">02 / {isId ? 'SEMUA PROYEK' : 'ALL PROJECTS'}</div>
							<h2 className="all-projects-title">
								<span className="project-flower coral">✿</span> {isId ? 'Semua Proyek' : 'All Projects'} <span className="project-flower lime">✿</span>
							</h2>
						</div>
						<p
							data-aos="fade-left"
							data-aos-delay="150">
							{isId ? 'Pilihan produk digital dan customer journey yang saya kerjakan di perbankan digital.' : 'A selection of digital products and customer journeys from digital banking.'}
						</p>
					</div>

					<div className="project-archive">
						{localizedProjects.map((project, index) => (
							<article
								className={`archive-card ${project.accent} ${project.image ? 'has-image' : ''}`}
								style={project.image ? { backgroundImage: `url("${project.image}")` } : undefined}
								key={`archive-${project.number}`}
								onClick={() => setActiveProject(project)}
								data-aos="fade-up"
								data-aos-delay={index * 120}>
								<span className="archive-topline">
									<span>{String(index + 1).padStart(2, '0')}</span>
									<span>{project.year}</span>
								</span>
								<span className="project-tag">{project.tag}</span>
								<strong>{project.title}</strong>
								<a
									className="archive-arrow"
									href={project.url}
									target="_blank"
									rel="noreferrer"
									onClick={(event) => event.stopPropagation()}>
									{isId ? 'Lihat detail proyek' : 'View case study'} <ArrowUpRight size={16} />
								</a>
							</article>
						))}
					</div>
				</section>

				{/* SKILLS */}
				<section
					id="skills"
					className="section skills">
					<div
						className="section-label"
						data-aos="fade-up">
						03 / {isId ? 'KEAHLIAN' : 'TOOLKIT'}
					</div>

					<div className="skills-grid">
						<div
							data-aos="fade-right"
							data-aos-duration="900">
							<h2>
								{isId ? 'Cara saya' : 'The way I'}
								<br />
								<em>{isId ? 'bekerja.' : 'work.'}</em>
							</h2>

							<p>{isId ? 'Saya menggabungkan konteks bisnis, kebutuhan nasabah, analisis terstruktur, dan komunikasi yang jelas dengan tim teknis maupun non-teknis.' : 'I bring together business context, customer needs, structured analysis, and clear communication with technical and non-technical teams.'}</p>
						</div>

						<div
							className="skill-block"
							data-aos="fade-left"
							data-aos-duration="900"
							data-aos-delay="150">
							<h4>{isId ? 'KEAHLIAN BISNIS & PRODUK' : 'BUSINESS & PRODUCT SKILLS'}</h4>

							<div className="chips">
								{skills.map((x, index) => (
									<span
										key={x}
										data-aos="zoom-in"
										data-aos-delay={200 + index * 80}>
										{React.createElement(skillIcons[index], { size: 15 })}
										{x}
									</span>
								))}
							</div>

												<h4 className="tools-title">{isId ? 'PERANGKAT' : 'TOOLS'}</h4>

							<div className="chips tools">
								{tools.map((x, index) => (
									<span
										key={x}
										data-aos="zoom-in"
										data-aos-delay={300 + index * 80}>
										<img
											className="tool-logo-image"
											src={toolLogos[x]}
											alt={`${x} logo`}
										/>
										{x}
									</span>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* CERTIFICATIONS */}
				<section id="certifications" className="section certifications">
					<div className="section-label" data-aos="fade-up">04 / {isId ? 'SERTIFIKASI' : 'CERTIFICATIONS'}</div>
					<div className="certifications-heading">
						<h2>{isId ? 'Terus belajar,' : 'Learning that'} <em>{isId ? 'terus berkembang.' : 'keeps going.'}</em></h2>
						<p>{isId ? 'Kursus dan workshop yang memperkuat cara saya memahami produk, UX, dan kolaborasi lintas fungsi.' : 'Courses and workshops that have shaped how I think about products, UX, and working with a team.'}</p>
					</div>
					<div className="certificate-grid">
						{certificates.map((certificate, index) => (
							<button
								className="certificate-card"
								style={{ backgroundImage: `url("${certificate.image}")` }}
								key={certificate.title}
								onClick={() => setActiveCertificate(certificate)}
								data-aos="fade-up"
								data-aos-delay={index * 120}>
									<span className="certificate-shade" />
								<span className="certificate-topline">{isId ? 'SERTIFIKAT' : 'CERTIFICATE'} <ArrowUpRight size={16} /></span>
									<strong>{isId ? certificate.idTitle : certificate.title}</strong>
								<span className="certificate-action">{isId ? 'Lihat sertifikat' : 'View certificate'}</span>
							</button>
						))}
					</div>
				</section>

				{/* EXPERIENCE */}
				<section className="section experience">
					<div
						className="section-label"
						data-aos="fade-up">
						05 / {isId ? 'PENGALAMAN' : 'EXPERIENCE'}
					</div>

					<div className="timeline">
						<div
							className="timeline-item"
							data-aos="fade-right"
							data-aos-duration="800">
							<span>06/2023 — NOW</span>

							<div>
								<h3>Testing Analyst</h3>
								<p>{isId ? 'PT Bank Central Asia · Digital Banking' : 'PT Bank Central Asia · Digital Banking'}</p>
							</div>

							<p className="timeline-detail">{isId ? 'Saya menganalisis requirement, meninjau customer journey, mengoordinasikan UAT, memvalidasi kebutuhan bisnis, dan bekerja sama dengan tim lintas fungsi.' : 'I analyzed requirements, reviewed customer journeys, coordinated UAT, validated business needs, and worked with cross-functional teams.'}</p>
						</div>

						<div
							className="timeline-item"
							data-aos="fade-left"
							data-aos-duration="800"
							data-aos-delay="150">
							<span>08/2022 — 11/2022</span>

							<div>
								<h3>{isId ? 'Magang Quality Control' : 'Quality Control Intern'}</h3>
								<p>PT Indofood Sukses Makmur</p>
							</div>

								<p className="timeline-detail">{isId ? 'Merancang penelitian, mengatur variabel, dan mengolah hasilnya menjadi rekomendasi yang dapat diterapkan.' : 'I planned the research, organized the variables, and turned the results into practical recommendations.'}</p>
						</div>

						<div
							className="timeline-item education"
							data-aos="fade-right"
							data-aos-duration="800"
							data-aos-delay="300">
							<span>2019 — 2023</span>

							<div>
								<h3>{isId ? 'Sarjana Teknologi Pangan' : 'Bachelor of Food Technology'}</h3>
								<p>Universitas Katolik Soegijapranata · {isId ? 'IPK 3,46/4,00' : 'GPA 3.46/4.00'}</p>
							</div>
						</div>
					</div>
				</section>

				{/* CONTACT */}
				<section
					id="contact"
					className="contact section">
					<div
						className="contact-inner"
						data-aos="fade-up"
						data-aos-duration="1000">
						<div className="section-label">06 / {isId ? 'HUBUNGI SAYA' : 'GET IN TOUCH'}</div>

						<h2
							data-aos="fade-up"
							data-aos-delay="100">
							{isId ? 'Mari membuat' : 'Let’s create'}
							<br />
							<em>{isId ? 'produk digital yang lebih baik.' : 'better digital experiences.'}</em>
						</h2>

						<p
							data-aos="fade-up"
							data-aos-delay="200">
							{isId ? 'Saya terbuka untuk berdiskusi tentang Business Analysis, Product Ownership, perbankan digital, dan pengembangan produk.' : 'I’m open to conversations about Business Analysis, Product Ownership, digital banking, and product delivery.'}
						</p>

						<a
							className="contact-email"
							href="mailto:Fina811@gmail.com"
							data-aos="zoom-in"
							data-aos-delay="300">
							Fina811@gmail.com <ArrowUpRight />
						</a>

						<div
							className="contact-meta"
							data-aos="fade-up"
							data-aos-delay="400">
							<span>
								<MapPin size={15} /> Tangerang, Indonesia
							</span>

							<a
								href="https://www.linkedin.com/in/safinakhairani/"
								target="_blank"
								rel="noreferrer">
								LinkedIn <ExternalLink size={14} />
							</a>

							<a
								href="https://www.instagram.com/safinakhairani/"
								target="_blank"
								rel="noreferrer">
								<Instagram size={15} /> @safinakhairani <ExternalLink size={14} />
							</a>
						</div>
					</div>
				</section>
			</main>

			<footer>
				<span>© 2026 Safina Khairani</span>
					<span>{isId ? 'PAHAMI · ANALISIS · KEMBANGKAN' : 'TEST · ANALYZE · IMPROVE'}</span>
			</footer>

			{/* PROJECT MODAL */}
			{activeProject && (
				<div
					className="modal-backdrop"
					onClick={() => setActiveProject(null)}>
					<div
						className="modal"
						onClick={(e) => e.stopPropagation()}
						data-aos="zoom-in"
						data-aos-duration="400">
						<button
							className="modal-close"
							onClick={() => setActiveProject(null)}>
							<X />
						</button>

						<span className="project-tag">{activeProject.tag}</span>

						<h2>{activeProject.title}</h2>

						<div className="modal-grid">
							<div
								data-aos="fade-right"
								data-aos-delay="100">
								<h4>{isId ? 'TANTANGAN BISNIS' : 'THE CHALLENGE'}</h4>
								<p>{activeProject.problem}</p>
							</div>

							<div
								data-aos="fade-left"
								data-aos-delay="150">
								<h4>{isId ? 'PERAN SAYA' : 'MY CONTRIBUTION'}</h4>
								<p>{activeProject.contribution}</p>
							</div>
						</div>
					</div>
				</div>
			)}

			{activeCertificate && (
				<div className="modal-backdrop" onClick={() => setActiveCertificate(null)}>
					<div className="certificate-modal" onClick={(event) => event.stopPropagation()}>
						<button className="modal-close" onClick={() => setActiveCertificate(null)} aria-label="Close certificate preview"><X /></button>
						<img src={activeCertificate.image} alt={activeCertificate.title} />
									<h2>{isId ? activeCertificate.idTitle : activeCertificate.title}</h2>
					</div>
				</div>
			)}
		</div>
	);
}

createRoot(document.getElementById('root')).render(<App />);

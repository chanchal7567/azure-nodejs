
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Professional Cloud Dashboard
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Azure Node.js Cloud Dashboard</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
    font-family: Arial, sans-serif;
    background: #080f1e;
    color: #ffffff;
    min-height: 100vh;
}

header {
    padding: 24px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #243047;
}

.logo { font-size: 21px; font-weight: bold; }
.logo span { color: #38bdf8; }

.live {
    background: #123c32;
    color: #4ade80;
    padding: 9px 16px;
    border-radius: 20px;
    font-size: 13px;
}

main { max-width: 1100px; margin: auto; padding: 65px 25px; }

.hero { text-align: center; margin-bottom: 55px; }

.hero h1 { font-size: clamp(32px, 6vw, 55px); margin-bottom: 18px; }

.hero h1 span {
    color: #38bdf8;
}

.hero p { color: #9caec5; font-size: 17px; line-height: 1.7; }

.button {
    display: inline-block;
    margin-top: 25px;
    padding: 13px 25px;
    border-radius: 8px;
    background: #0284c7;
    color: white;
    text-decoration: none;
    font-weight: bold;
}

.section-title { margin-bottom: 22px; font-size: 22px; }

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 18px;
}

.card {
    background: #111d31;
    border: 1px solid #263650;
    border-radius: 14px;
    padding: 25px;
}

.card .icon { font-size: 30px; margin-bottom: 18px; }
.card h3 { margin-bottom: 12px; }
.card p { color: #9caec5; font-size: 14px; }
.status { color: #4ade80 !important; margin-top: 13px; }

.architecture {
    margin-top: 45px;
    background: #111d31;
    border: 1px solid #263650;
    padding: 28px;
    border-radius: 14px;
}

.flow {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    margin-top: 25px;
}

.flow span {
    background: #1d304c;
    padding: 15px 22px;
    border-radius: 9px;
    color: #7dd3fc;
    font-weight: bold;
}

footer {
    text-align: center;
    padding: 25px;
    color: #8293aa;
    border-top: 1px solid #243047;
    margin-top: 60px;
    font-size: 13px;
}

@media(max-width: 600px) {
    header { padding: 20px; }
    main { padding-top: 45px; }
    .flow { gap: 10px; }
}
</style>
</head>
<body>

<header>
    <div class="logo">☁ AZURE <span>NODE.JS</span></div>
    <div class="live">● APPLICATION LIVE</div>
</header>

<main>
    <section class="hero">
        <h1>Welcome to the <span>Cloud.</span></h1>
        <p>
            Built with Node.js. Containerized with Docker.<br>
            Deployed on Microsoft Azure.
        </p>
        <a class="button" href="/health">Check Application Health →</a>
    </section>

    <h2 class="section-title">Infrastructure Overview</h2>

    <section class="cards">
        <div class="card">
            <div class="icon">☁️</div>
            <h3>Azure VM</h3>
            <p>Ubuntu 24.04 Cloud Server</p>
            <p class="status">● Running</p>
        </div>

        <div class="card">
            <div class="icon">🐳</div>
            <h3>Docker</h3>
            <p>Containerized Node.js Application</p>
            <p class="status">● Container Active</p>
        </div>

        <div class="card">
            <div class="icon">📦</div>
            <h3>Azure ACR</h3>
            <p>nodejs.azurecr.io</p>
            <p class="status">● Image v1</p>
        </div>

        <div class="card">
            <div class="icon">⚡</div>
            <h3>Node.js</h3>
            <p>Express Application</p>
            <p class="status">● Service Running</p>
        </div>
    </section>

    <section class="architecture">
        <h2>Deployment Architecture</h2>
        <div class="flow">
            <span>GitHub</span>
            <b>→</b>
            <span>Docker</span>
            <b>→</b>
            <span>Azure ACR</span>
            <b>→</b>
            <span>Azure VM</span>
        </div>
    </section>
</main>

<footer>
    Azure Node.js Cloud Deployment Project | Powered by Docker & Microsoft Azure
</footer>

</body>
</html>
    `);
});

// Health Check API
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        message: 'Application is running'
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});

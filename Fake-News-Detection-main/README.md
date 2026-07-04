# Fake News Detection Using AI Final Project

Fake News Detection Using AI is a full-stack fake news detection project built with:

- React + Vite frontend
- Spring Boot backend
- Python Flask ML service
- MySQL for storing analysis history

Flow:

`Frontend -> Spring Boot -> Flask ML API -> Trained fake news model`

## Final Project Features

- Manual news analysis from raw text or article URL
- Rich AI result card with prediction, confidence, sentiment, risk level, keywords, and reasoning flags
- Dashboard metrics from saved history
- Live headlines from NewsAPI
- AI View for live headlines, so recent articles can be auto-classified
- Searchable and filterable analysis history
- Persistent result storage in MySQL

## Project Structure

```text
fake news/
|-- frontend/
|-- python-service/
|-- spring-backend/
`-- README.md
```

## 1. Run the Python ML Service

```powershell
cd "c:\Users\HP\Downloads\fake news\fake news\python-service"
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python model\train_model.py
python app.py
```

Flask runs on `http://localhost:5000`.

Useful endpoint:

- `GET /health`
- `POST /predict`

## 2. Run the Spring Boot Backend

Set environment variables first:

```powershell
$env:NEWS_API_KEY="your_newsapi_key"
$env:DB_URL="jdbc:mysql://localhost:3306/fake_news_db?createDatabaseIfNotExist=true"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:FLASK_API_BASE_URL="http://localhost:5000"
```

Then start Spring Boot:

```powershell
cd "c:\Users\HP\Downloads\fake news\fake news\spring-backend"
mvn spring-boot:run
```

Backend runs on `http://localhost:8080`.

Main endpoints:

- `POST /api/news/analyze`
- `POST /api/news/analyze-batch`
- `GET /api/news/live`
- `GET /api/news/live/analyzed`
- `GET /api/news/history`
- `GET /api/news/dashboard`

## 3. Run the Frontend

```powershell
cd "c:\Users\HP\Downloads\fake news\fake news\frontend"
npm install
npm run dev
```

Frontend dev server usually runs on `http://localhost:5173`.

## Suggested Demo Flow

1. Open the home page and analyze one real-looking text.
2. Analyze one obviously suspicious headline.
3. Show the dashboard counters and keyword chips updating.
4. Open `Live News` and switch to `AI View`.
5. Open `History` and filter by `Fake` or `Real`.

## Build Verification

Verified locally in this workspace:

- `npm run build`
- `mvn -q test`

## Notes

- NewsAPI headlines require a valid `NEWS_API_KEY`.
- The included dataset is fine for a project demo, but not for production accuracy.
- For best results, use a larger dataset and retrain the model.

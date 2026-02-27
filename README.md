# Wealth Scoreboard

A comprehensive life assessment and tracking application that helps you evaluate and optimize your personal "wealth" across multiple life dimensions.

## Overview

Wealth Scoreboard is inspired by **Sahil Bloom's "The 5 Types of Wealth"** book—a framework that treats wealth as a portfolio of 5 wealth types (Time, Social, Mental, Physical, Financial). This app adapts that framework into customizable life domains, each containing assessment questions to evaluate performance and generate an overall portfolio score.

Just as a financial portfolio manager tracks assets, allocations, and performance over time, this app helps you assess, track, and improve your overall life portfolio.

The app treats your life as a portfolio with customizable "wealth" dimensions, each scored on a 0-20 scale. It provides age-based insights (Window Awareness) to help you understand optimal timing for investments in each life area.

## Features

### Core Dimensions (Customizable)

The app comes with four default life domains, but **you can fully customize both the domains/wealth types and their questions** to match your own framework. Import your own structure via CSV to create completely personalized assessments.

### Assessment System

- **Slider-based questions** (0-20 scale) for each dimension
- **Automatic scoring** - dimension scores and overall portfolio health
- **Status indicators:**
  - 🟢 **Thriving** (15-20)
  - 🟠 **Solid** (13-14.9)
  - 🔴 **Needs Attention** (< 13)

### Window Awareness

Each dimension has its own optimal timing window based on your age. The app shows:
- Which life phase you're in for each dimension
- Personalized insights about timing opportunities
- A visual Life Arc showing your overall position in the life utility curve

For example:
- **Career**: Peak time utility window (25-35), Time famine period (35-55)
- **Health**: Peak investment window (≤35), Maintenance critical (35-50)
- **Wealth**: Peak earning growth window (25-40), Distribution phase (65+)

### Visualizations

- **Radar Chart** - Overview of all dimensions at a glance
- **Trend Charts** - Track scores over time (last 10 assessments)
- **Life Arc** - Your position on the combined wealth utility curve
- **Dimension Breakdown** - Color-coded progress bars

### Data Management

- **Save Assessments** - Store periodic snapshots to history
- **Export JSON** - Backup your data
- **Export HTML Report** - Generate a printable full report
- **Import JSON** - Restore from backup
- **Import CSV** - Add custom dimensions and questions
- **Dimension Mapping** - Intelligent mapping when importing history with different structures

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173` (or similar port).

### Quick Start

1. **Set your age** - Used for Window Awareness insights
2. **Complete Assessment** - Answer questions for each dimension using sliders (0-20)
3. **Save** - Store your assessment to history
4. **Track over time** - Return periodically to reassess and see trends

## UI Preview

Sample snapshots from the app:

| Screenshot | Description |
|------------|--------------|
| ![Portfolio Score](assets/Portfolio%20Score.png) | Overall portfolio health with radar chart |
| ![Assessment Score History](assets/Assessment%20Score%20History.png) | Trend visualization of scores over time |
| ![Life Window Awareness](assets/Life%20Window%20Awareness.png) | Age-based window insights for each dimension |
| ![Sample Assessment CD](assets/Sample%20Assessment%20CD.png) | Career Development assessment interface |
| ![Sample Assessment PD](assets/Sample%20Assessment%20PD.png) | Personal Development assessment interface |

## Customization

### Custom Domains & Questions

One of the most powerful features is the ability to **fully customize your wealth types/domains and assessment questions**. You can import a CSV file to define your own structure:

- **Custom domains/wealth types** - Create your own categories (e.g., Family, Spirituality, Hobbies)
- **Custom questions** - Add as many questions as you want per domain (each question is a new row)

Importing a CSV will replace the default four domains with your custom structure, while preserving your assessment history.

**CSV Format:**

A template file is available at [`data/import-template.csv`](data/import-template.csv).

```
Theme,Question
Personal Development,Did you maintain consistent habits of reading?
Career Development,Do you feel excited by your career trajectory?
Health & Wellness,How consistent was your training?
Wealth & Money,How well could you maintain lifestyle if income dropped?
```

Each row represents one question. Multiple questions for the same theme are added as separate rows with the same theme name.

### Data Persistence

All data is stored in your browser's local storage. Use the Export feature regularly to back up your data.

## Technology

- **React** - UI framework
- **Vite** - Build tool
- **Recharts** - Data visualization (Radar, Line charts)
- **Local Storage** - Data persistence

## Credit

Inspired by **Sahil Bloom's "The 5 Types of Wealth"** - a framework that treats wealth as a portfolio of five types: Time, Social, Mental, Physical, and Financial wealth.

## License

[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

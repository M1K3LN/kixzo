# Kixzo - Data Schema

## Core Entities

### Upload

Represents a file uploaded by the user for analysis.

| Field       | Type     | Description                          |
|-------------|----------|--------------------------------------|
| id          | string   | Unique identifier (UUID)            |
| filename    | string   | Original filename                    |
| fileType    | string   | MIME type (csv, xlsx)               |
| fileSize    | number   | Size in bytes                        |
| rowCount    | number   | Number of data rows parsed          |
| status      | enum     | pending, processing, completed, error |
| createdAt   | datetime | Upload timestamp                     |
| updatedAt   | datetime | Last updated                         |

### Transaction

Individual spend line items parsed from uploads.

| Field       | Type     | Description                          |
|-------------|----------|--------------------------------------|
| id          | string   | Unique identifier                    |
| uploadId    | string   | FK to Upload                         |
| date        | date     | Transaction date                     |
| vendor      | string   | Vendor / payee name                  |
| category    | string   | Spend category (AI-classified)      |
| description | string   | Line item description                |
| amount      | number   | Dollar amount                        |
| department  | string   | School / department (if available)  |
| fundSource  | string   | Budget fund code (if available)     |

### Finding

An issue or insight identified by AI analysis.

| Field       | Type     | Description                          |
|-------------|----------|--------------------------------------|
| id          | string   | Unique identifier                    |
| uploadId    | string   | FK to Upload                         |
| type        | enum     | duplicate, overcharge, anomaly, underutilized, overlap |
| severity    | enum     | high, medium, low                    |
| title       | string   | Short description                    |
| description | string   | Detailed explanation                 |
| evidence    | json     | Supporting data points               |
| savingsMin  | number   | Estimated minimum savings ($)       |
| savingsMax  | number   | Estimated maximum savings ($)       |
| createdAt   | datetime | When finding was generated           |

### Recommendation

Actionable suggestion derived from findings.

| Field       | Type     | Description                          |
|-------------|----------|--------------------------------------|
| id          | string   | Unique identifier                    |
| findingId   | string   | FK to Finding (nullable)            |
| uploadId    | string   | FK to Upload                         |
| priority    | enum     | high, medium, low                    |
| title       | string   | Action title                         |
| description | string   | What to do and why                   |
| impact      | string   | Expected outcome                     |
| effort      | enum     | easy, moderate, hard                 |
| savings     | number   | Estimated annual savings ($)        |
| status      | enum     | pending, in_progress, completed, dismissed |
| createdAt   | datetime | When recommendation was generated    |

## Relationships

```
Upload 1──* Transaction
Upload 1──* Finding
Upload 1──* Recommendation
Finding 1──* Recommendation
```

## Notes

- All monetary values stored in cents (integers) to avoid floating point issues
- Categories are AI-assigned but can be overridden by the user in future phases
- Evidence field stores JSON arrays of transaction IDs and context that support the finding

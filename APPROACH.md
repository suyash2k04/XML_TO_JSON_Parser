# Approach: XML → JSON Parser

## 🎯 Objective
Develop a **custom XML → JSON parser** (without using XML libraries), wrap it in a REST API, and provide a small frontend to make it easy to use.
---

## Parser Design (parser.js)
### 1. Preprocessing
- Remove XML declaration (`<?xml version="1.0"?>`)
- Remove XML comments (`<!-- ... -->`)

### 2. Entity Handling
- `decodeEntities()` replaces common XML entities:
  - `&amp;` → `&`
  - `&lt;` → `<`
  - `&gt;` → `>`
  - `&quot;` → `"`
  - `&apos;` → `'`

### 3. Attribute Parsing
- `parseAttributes()` uses a regex `(\w+)="([^"]*)"` to capture key-value pairs.
- Each attribute stored with `_` prefix to avoid collision with tag names:
  - Example: `<book id="001">` → `{ "_id": "001" }`

### 4. Recursive Node Parsing
- Core function `parseNode()`:
  - Uses regex to match `<tag>...</tag>` or `<tag .../>` (self-closing).
  - Recursively parses inner content.
  - If multiple elements of same name exist, converts to array.
  - Combines attributes + children + text content into a single object.

---

## Testing (parser.test.js)
- Used **Jest** to compare parser output with `output.json`.
- Ensures the parser works correctly for:
  - Nested elements
  - Attributes
  - Entity references
  - Self-closing tags
  - Arrays for repeated elements

---

## Backend (index.js)
- Built with **Express**.
- Endpoint: `POST /api/xmlToJson`
- Reads `test.xml`, parses it, writes `output.json`, and responds with JSON.
- Added **CORS** support to allow frontend requests.

---

## Frontend (React + Vite)
- Minimal UI with one button:
  - Calls backend endpoint
  - Converts XML → JSON
  - Automatically downloads `output.json`
- Styled with gradient background, card container, hover animation.

---

## Challenges & Solutions
| Challenge | Solution |
|----------|-----------|
| Attributes and text needed to be stored together | Prefixed attributes with `_` to avoid conflicts |
| Handling nested tags | Implemented recursive function `parseNode()` |
| Repeated tags (e.g. multiple `<book>` elements) | Converted single object to array dynamically |
| Entity references | Created `decodeEntities()` for 5 standard XML entities |

---

## 🚀 Future Enhancements
- Support for single-quoted attributes
- Support for CDATA sections
- Better handling of mixed content (text + child elements)
- Decode numeric entities (`&#xNN;`)
- Async file reading/writing for better scalability

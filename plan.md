# FlowForge UI — Full Project Plan

## 1. Project Overview
FlowForge UI is a visual workflow builder where users create AI pipelines using drag-and-drop blocks.
Users build workflows like:
* Text → summarize → translate → output
* File → extract text → classify → export
* Prompt → GPT → save results

The app focuses on **UI clarity, smooth interaction, dynamic workflows, and UX simplicity**.

**Tech Stack:**
* **Next.js (App Router)**
* **TypeScript**
* **Tailwind CSS**
* **React Flow** for canvas
* **Zustand** for global state
* **OpenAI API / Local AI**
* **ShadCN UI** for clean design
* **Clerk** for Authentication

---

## 2. Target Users
* Students learning AI prompts
* Developers testing models
* Content creators organizing prompts
* Startups testing AI ideas visually
* You — for personal use and portfolio

---

## 3. Platform Goals
1. Simple UI
2. Easy to build workflows
3. Flexible block system
4. Live execution
5. Export & import workflows
6. Clean and fast performance
7. Ready for future upgrades like real-time collaboration
8. Secure User Authentication

---

## 4. Core Features

### 4.1 Authentication (New)
* Sign Up / Sign In (Email, Google, GitHub)
* Protected Dashboard and Workflow Routes
* User Profile Management

### 4.1 Workspace Canvas
* Drag blocks
* Move blocks
* Connect blocks
* Zoom & Pan
* Snap-to-grid & Auto-align
* **Context menu (Right-click):**
  * Delete block
  * Duplicate block
  * Add comment

### 4.2 Blocks
**Input Blocks:**
* Text Input
* File Upload
* URL Input

**AI Blocks:**
* Prompt Block
* Summarize
* Translate
* Sentiment
* Classifier
* Embedding Generator
* Vision Model Block (optional)

**Utility Blocks:**
* Delay
* Formatter
* Split Text
* Merge Text
* Condition Block (IF/ELSE)

**Output Blocks:**
* Display Output
* Download File
* Save to Local Storage

---

## 5. Block Structure (Technical)
Each block contains:
```typescript
interface Block {
  id: string;
  type: string;
  position: { x: number, y: number };
  data: {
    title: string;
    config: Record<string, any>;
    model?: string;
    inputType?: string;
    outputType?: string;
  };
}
```

Connection:
```typescript
interface Connection {
  source: string; // block1.outputId
  target: string; // block2.inputId
}
```

---

## 6. UI Pages

### 6.1 Splash Screen
* Logo animation
* Fade-in transition

### 6.2 Dashboard
**Sections:**
* Recent Workflows
* Create New
* Templates
* Favorites

**Workflow card:**
* Name
* Blocks count
* Last edited
* Run button
* Delete workflow

### 6.3 Workflow Editor (Main UI)
**Layout:**
* **Left Sidebar:** Block library
* **Center:** Canvas
* **Right Sidebar:** Selected block settings
* **Top Bar:** Actions

**Top Bar Actions:**
* Run
* Save
* Undo / Redo
* Fullscreen Canvas
* Export (JSON)
* Import
* Settings

---

## 7. Detailed Block Settings Panel
When a block is selected:

**Input Blocks:**
* Placeholder
* Sample data
* Auto-trim

**AI Blocks:**
* Prompt editor
* Model selector
* Temperature
* Max tokens
* System instructions
* Show input preview
* Show previous output

**Output Blocks:**
* Display format
* JSON / Text / Table
* Download button
* Auto-scroll

---

## 8. Workflow Execution Engine
When user clicks Run:
1. Validate workflow
2. Identify starting blocks
3. Execute in order
4. Pass output to next block
5. Handle errors
6. Show progress

**Execution Visuals:**
* Blocks glow when active
* Animated arrows
* Running logs in sidebar
* Output window opens

---

## 9. State Management (Zustand)

**uiSlice:**
* selectedBlock
* selectedConnection
* theme

**workflowSlice:**
* blocks
* connections
* currentWorkflow
* saveWorkflow
* loadWorkflow
* exportWorkflow

**settingsSlice:**
* modelSettings
* API keys
* language

---

## 10. Data Persistence
* **Local Storage:** Autosave every 5 seconds
* **File Export:** `workflow.json`
* **Cloud Sync (Future):** Supabase, Appwrite, Firebase

---

## 11. Component Architecture
```
/components
  /canvas
    - FlowCanvas.tsx
    - BlockNode.tsx
    - ConnectionLine.tsx
  /sidebar-left
    - BlockLibrary.tsx
    - BlockCategory.tsx
  /sidebar-right
    - SettingsPanel.tsx
    - BlockSettings.tsx
  /topbar
    - Toolbar.tsx
    - RunButton.tsx
    - SaveButton.tsx
  /modals
    - RunOutputModal.tsx
    - ExportModal.tsx
  /workflow
    - WorkflowCard.tsx
    - WorkflowGrid.tsx
```

---

## 12. Folder Structure
```
src/
  app/
    dashboard/
    workflow/[id]/
  components/
  lib/
  store/
  types/
  utils/
  hooks/
  styles/
```

---

## 13. Design Style Guide
* **Colors:** Slate background, Soft shadows, Clean contrasts
* **Typography:** Inter, 14–16px readable text
* **Motion:** Smooth transitions, Low-latency drag interactions
* **Cards:** Rounded corners, Hover glow

---

## 14. AI Integration Layer
**API wrapper:** `POST /api/runBlock`

**Backend logic:**
1. Receive block
2. Check type
3. Run model call
4. Return output

**Future upgrade:** Local LLaMA / LMStudio integration

---

## 15. Security Considerations
* API keys stored client-side only
* No server logs user prompts
* Encryption optional

---

## 16. Performance Optimizations
* React Flow memoization
* Virtualized lists
* Debounced UI updates
* Lazy-loaded blocks
* Split components

---

## 17. Testing Strategy
* **Unit Tests:** Block config, Workflow JSON validator
* **Integration Tests:** Run workflow sequences
* **UI Tests:** Drag-and-drop, Settings change, Export/import

---

## 18. Deployment
* Vercel, Netlify, or Cloudflare pages

---

## 19. Analytics (Optional)
* Most used blocks, Exported workflows, Model usage

---

## 20. Future Roadmap
* **Phase 2:** Templates gallery, Workflow AI suggestions
* **Phase 3:** Realtime collaboration, Comments, Workflow sharing
* **Phase 4:** Marketplace for workflows, Plugin system

---

## 21. MVP Timeline
* **Week 1:** Project setup, UI skeleton, Basic canvas
* **Week 2:** Block system, Block library, Sidebar UI
* **Week 3:** Block settings, Workflow execution, Output modal
* **Week 4:** Export/import, Dashboard, Templates
* **Week 5:** Testing + polishing, Deploy on Vercel

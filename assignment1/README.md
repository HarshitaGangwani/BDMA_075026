# Assignment 1 — MongoDB Data Modelling and Querying

## Objective
Create a dataset for a real-world domain, organise it in MongoDB, explain the data model, clean and validate the data, and demonstrate useful queries.

**Important:** The domain and dataset have not yet been selected. Do not invent observations or describe synthetic records as real.

## Work to complete

### 1. Domain and dataset
- [ ] Explain the selected real-world domain and why it is suitable.
- [ ] Cite the dataset source and URL.
- [ ] Record licence/usage conditions, coverage period, unit of observation, and collection method.
- [ ] State whether records are real, anonymised, or synthetic.

### 2. Data model
- [ ] Identify collections/entities and justify the structure.
- [ ] Define unique identifiers and relationships.
- [ ] Include a relationship diagram or relationship table.
- [ ] Show representative MongoDB documents.
- [ ] Create a data dictionary: field, meaning, type, example, and validation rule.

### 3. Cleaning and validation
- [ ] Check missing values, duplicates, inconsistent formats, invalid values, and relationship integrity.
- [ ] Explain cleaning decisions in a cleaning log.
- [ ] Record before/after record counts.
- [ ] Preserve the original dataset where the licence permits.

### 4. MongoDB implementation and queries
- [ ] Provide runnable database/collection creation and insertion commands.
- [ ] Explain setup/import steps and required software.
- [ ] Include queries for filtering, projection, sorting, counts, and relationship-aware analysis.
- [ ] Explain each important query and its output.

### 5. Interpretation
- [ ] Explain what outputs show and why they matter.
- [ ] State assumptions and limitations.
- [ ] Ensure another person can reproduce the work from the instructions.

## Folder guide
- `data/raw/`: original permitted data or instructions to obtain it.
- `data/cleaned/`: cleaned data or reproducible cleaning output.
- `documentation/`: data dictionary, model diagram, and cleaning log.
- `queries/`: runnable MongoDB scripts.
- `outputs/`: query outputs and explanations.

## Execution instructions
Once the dataset and MongoDB environment are chosen, document the MongoDB version, database/collection names, data import steps, script execution order, and expected outputs.

Keep credentials outside committed files. Use environment variables or a local ignored configuration file.

## AI-use disclosure
Record which AI tools assisted with brainstorming, code, debugging, analysis, or editing. Verify all code and be able to explain the submitted work.

## Final checklist
- [ ] Domain and dataset source documented.
- [ ] Model, relationships, sample documents, and data dictionary included.
- [ ] Cleaning and validation evidence included.
- [ ] Before/after counts reported.
- [ ] Queries run and outputs interpreted.
- [ ] Limitations and AI disclosure included.

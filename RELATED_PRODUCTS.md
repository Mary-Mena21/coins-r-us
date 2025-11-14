# Related Products Decision Log

## Decision: Implement Related Products as an Array of IDs within Product JSON

### Date: 2025-11-11 01:10:09 UTC

### Rationale:
To fulfill the requirement of displaying related products when a user views a product, a direct and efficient method was chosen. Embedding a `related_products` array within each product's JSON object in `database.json` allows for quick retrieval of related items without requiring complex database joins or additional lookups. This approach keeps the product data self-contained and simplifies the logic for fetching and displaying related items on the client side.

### Implementation Details:
- Each product object in `database.json` now includes a new field: `"related_products": []`.
- This field is an array of strings, where each string is the `id` of another product considered "related."
- For the initial 10 products, `related_products` arrays have been populated with sample IDs to demonstrate the functionality. These relationships are arbitrary for demonstration purposes and can be refined later based on business logic (e.g., same denomination, similar year, etc.).
- When a product is viewed, its `related_products` array can be iterated to fetch the corresponding product details from the `coins` array in `database.json`.

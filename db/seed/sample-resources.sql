-- Sample resources for development/testing
-- Run via: npm run db:seed (from app/)

INSERT OR IGNORE INTO resources (id, org_name, description, website_url, phone, address, city, status, source) VALUES
  (1, 'Pioneer Human Services', 'Comprehensive reentry support including housing, employment, and treatment services for formerly incarcerated individuals.', 'https://pioneerhumanservices.org', '206-624-0082', '7440 W Marginal Way S', 'Seattle', 'active', 'manual'),
  (2, 'King County Housing Authority', 'Affordable housing programs and rental assistance for low-income residents in King County.', 'https://kcha.org', '206-574-1100', '600 Andover Park W', 'Tukwila', 'active', 'manual'),
  (3, 'Northwest Justice Project', 'Free civil legal aid for low-income individuals including record expungement and housing disputes.', 'https://nwjustice.org', '206-464-1519', '401 2nd Ave S, Suite 407', 'Seattle', 'active', 'manual'),
  (4, 'Fare Start', 'Job training and employment services in the food industry for people experiencing barriers to employment.', 'https://farestart.org', '206-267-7601', '700 Virginia St', 'Seattle', 'needs_review', 'ai_discovered'),
  (5, 'Kent Youth and Family Services', 'Mental health counseling, substance use recovery, and family support for South King County residents.', 'https://kyfs.org', '253-859-0300', '232 2nd Ave S', 'Kent', 'active', 'manual');

-- Link sample resources to categories
-- Pioneer Human Services: Housing, Employment Readiness, Substance Use & Recovery, Reentry Programs
INSERT OR IGNORE INTO resource_categories (resource_id, category_id)
  SELECT 1, id FROM categories WHERE name IN ('Housing', 'Employment Readiness', 'Substance Use & Recovery', 'Reentry Programs');

-- King County Housing Authority: Housing, Benefits & Entitlements
INSERT OR IGNORE INTO resource_categories (resource_id, category_id)
  SELECT 2, id FROM categories WHERE name IN ('Housing', 'Benefits & Entitlements');

-- Northwest Justice Project: Legal
INSERT OR IGNORE INTO resource_categories (resource_id, category_id)
  SELECT 3, id FROM categories WHERE name IN ('Legal');

-- Fare Start: Jobs, Employment Readiness, Food
INSERT OR IGNORE INTO resource_categories (resource_id, category_id)
  SELECT 4, id FROM categories WHERE name IN ('Jobs', 'Employment Readiness', 'Food');

-- Kent Youth and Family Services: Mental Health, Substance Use & Recovery, Childcare & Family
INSERT OR IGNORE INTO resource_categories (resource_id, category_id)
  SELECT 5, id FROM categories WHERE name IN ('Mental Health', 'Substance Use & Recovery', 'Childcare & Family');

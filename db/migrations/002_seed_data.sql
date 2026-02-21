-- ============================================================
-- SEED: Categories (22 entries)
-- ============================================================

INSERT OR IGNORE INTO categories (name, description) VALUES
  ('Housing', 'Transitional housing, permanent supportive housing, rent assistance'),
  ('Shelters', 'Emergency shelters, warming centers, safe parking, overnight beds'),
  ('Basic Needs & Supplies', 'Clothing, hygiene products, household supplies, laundry'),
  ('Food', 'Food banks, meal programs, SNAP/EBT enrollment, community kitchens'),
  ('IDs & Documents', 'State ID, birth certificate, Social Security card, DD-214'),
  ('Healthcare', 'Medical clinics, dental, vision, prescriptions, health insurance'),
  ('Mental Health', 'Counseling, psychiatric services, crisis lines, trauma-informed care'),
  ('Substance Use & Recovery', 'Detox, MAT, inpatient/outpatient, sober housing, AA/NA'),
  ('Education & Financial Aid', 'GED, college, vocational school, scholarships, Pell Grants'),
  ('Employment Readiness', 'Job training, resume building, interview prep, certifications'),
  ('Jobs', 'Job boards, fair-chance employers, temp agencies, day labor, volunteer opportunities'),
  ('Legal', 'Public defenders, civil legal aid, record expungement/vacation'),
  ('Transportation', 'Bus passes, ORCA cards, ride programs, driver''s license reinstatement'),
  ('Benefits & Entitlements', 'SSI/SSDI, TANF, Apple Health, General Assistance'),
  ('Childcare & Family', 'Childcare assistance, parenting classes, family reunification'),
  ('Financial Services', 'Bank accounts, credit repair, financial literacy, tax prep'),
  ('Technology Access', 'Free phones (Lifeline), internet assistance, computer labs'),
  ('Faith & Community', 'Church-based programs, peer support groups, mentoring'),
  ('Domestic Violence', 'DV shelters, safety planning, protective orders, intervention'),
  ('Veterans Services', 'VA healthcare, SSVF housing, Veterans Treatment Court'),
  ('Sex Offense Services', 'SORNA compliance, approved housing, specialized treatment'),
  ('Reentry Programs', 'Reentry navigators, supervision compliance, transition planning');

-- ============================================================
-- SEED: Offense Types (6 entries)
-- ============================================================

INSERT OR IGNORE INTO offense_types (name, description) VALUES
  ('sex_offense', 'Sex offense conviction'),
  ('violent_offense', 'Violent crime conviction'),
  ('arson', 'Arson conviction'),
  ('drug_offense', 'Drug-related conviction'),
  ('dv_offense', 'Domestic violence conviction'),
  ('felony', 'Any felony conviction');

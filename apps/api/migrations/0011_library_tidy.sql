-- (library tidy, founder answer 19, 2026-11-30) A DATA FIX for the live library, not a schema change. The founder applies it to the live
-- database BEFORE the deploy of this round (pnpm --filter @kreators/api db:migrate runs every new migration in order; it changes no table).
--
-- What it does: renames "Rode Mic" to "Rode", gives the "Guess the Price V01".."V07" series part numbers, fixes spelling and title case, and fills
-- the empty categories from each brand's own website. Only the HIGH-confidence fixes of research r3 (.work/growth2/research/library-fixes.json,
-- drafted from the public /api/videos list of 2026-11-30, 107 live rows): 131 changes. It never deletes a row and never touches a MEGA field.
--
-- Safe to re-run, and a no-op on a fresh or test database: every UPDATE names its row by id AND by the exact value it replaces (or is empty), so a
-- row already changed (by this file or by hand in /admin) or absent is left alone. No BEGIN/COMMIT (D1 refuses them). The public list is cached
-- for 60 s, so the changes show within a minute.
--
-- Left out on purpose (medium confidence or needing the founder; do them in /admin if you agree):
--   * "Royal Oak GTP" -> "Guess the Price: Royaloak Recliner Sofa" and "Apple Macbook GTP" -> "Guess the Price: Apple MacBook" (read from posters).
--   * "Equipments" -> "Equipment".
--   * Categories for Offlyn ("Events and community") and Ansh Mehra ("Creators").
--   * "Jinal Modi" (title "Sunfeast"): whether the client was the creator or Sunfeast could not be checked, and naming Sunfeast needs its OK.
--   * YourPlug and FyndFlow categories: their business is not confirmed.


-- 1. Brand: one name per brand. The logo map, "Trusted by" and /events all say "Rode"; with "Rode Mic" the tile shows a letter disc.
UPDATE videos SET brand = 'Rode', updated_at = datetime('now') WHERE id = '40bfe8f1-9a6b-48ac-bce5-14fbac17272f' AND brand = 'Rode Mic';

-- 2. "Guess the Price V01" to "V07": several products in each video, so a part number instead of a version tag. "guess the price" still matches.
UPDATE videos SET title = 'Guess the Price, Part 1', updated_at = datetime('now') WHERE id = '5cb6798a-1215-4b5e-8066-f9405f2554a6' AND title = 'Guess the Price V01';
UPDATE videos SET title = 'Guess the Price, Part 2', updated_at = datetime('now') WHERE id = '233716c3-cd30-472a-add0-f41ea55376c2' AND title = 'Guess the Price V02';
UPDATE videos SET title = 'Guess the Price, Part 3', updated_at = datetime('now') WHERE id = 'fe75a867-3c0a-4629-992c-d807af5caaa9' AND title = 'Guess the Price V03';
UPDATE videos SET title = 'Guess the Price, Part 4', updated_at = datetime('now') WHERE id = 'aa4fd3d5-5751-46ab-8394-ad7191ac9cfe' AND title = 'Guess the Price V04';
UPDATE videos SET title = 'Guess the Price, Part 5', updated_at = datetime('now') WHERE id = 'cf78d512-64cf-4fb5-9ce0-c533b04d83aa' AND title = 'Guess the Price V05';
UPDATE videos SET title = 'Guess the Price, Part 6', updated_at = datetime('now') WHERE id = 'dab45531-b41a-4c61-9492-66d979ca1041' AND title = 'Guess the Price V06';
UPDATE videos SET title = 'Guess the Price, Part 7', updated_at = datetime('now') WHERE id = '51ffe66b-3e4c-4c67-8554-b70e509a965f' AND title = 'Guess the Price V07';

-- 3. Spelling and version tags (iPhone, AirPods, Doesn't, Turn-Offs, "Trust blindly v01").
UPDATE videos SET title = 'Trust Blindly', updated_at = datetime('now') WHERE id = '18163d9a-ab8a-4395-8360-2bfe6a9aec0e' AND title = 'Trust blindly v01';
UPDATE videos SET title = 'iPhone Pricing', updated_at = datetime('now') WHERE id = '289aff18-a955-41c8-a3cf-31e1fd1ee753' AND title = 'Iphone Pricing';
UPDATE videos SET title = 'iPhone Overhyped', updated_at = datetime('now') WHERE id = '4a7c6838-aa11-47dd-89b4-799de9c98652' AND title = 'Iphone Overhyped';
UPDATE videos SET title = 'Apple AirPods Max', updated_at = datetime('now') WHERE id = 'ffa6ec12-f0e1-4af4-8b86-532a6c3f9939' AND title = 'Apple Airpods Max';
UPDATE videos SET title = 'Still Doesn’t Feel Home', updated_at = datetime('now') WHERE id = '2c702ef0-68cc-48fb-a30e-d6542b562d04' AND title = 'Still Doesnt Feel Home';
UPDATE videos SET title = 'Turn-Offs for Women', updated_at = datetime('now') WHERE id = 'ba7cc955-7718-43ae-8401-49f620dd6b1c' AND title = 'Turn offs for Women';

-- 4. Title case, as the newer batches are written. The site matches titles without case, so no page changes.
UPDATE videos SET title = 'What Does This Remind', updated_at = datetime('now') WHERE id = 'a84f1350-4277-43fc-9462-8f9068b5b198' AND title = 'What does this Remind';
UPDATE videos SET title = 'How Much Money', updated_at = datetime('now') WHERE id = '9157fef0-f765-406d-ab18-08e792244858' AND title = 'How much Money';
UPDATE videos SET title = 'Annoying Part', updated_at = datetime('now') WHERE id = '3d653f84-621f-46cf-9862-7f3d89b78b39' AND title = 'Annoying part';
UPDATE videos SET title = 'Branded vs Unbranded', updated_at = datetime('now') WHERE id = 'b81aaede-1e6d-4183-a31c-70f3fbcd64ce' AND title = 'Branded vs unbranded';
UPDATE videos SET title = 'Home Setup', updated_at = datetime('now') WHERE id = '46ab856d-5b33-453d-8327-931eef0fe6e2' AND title = 'Home setup';
UPDATE videos SET title = 'Iconic Chair', updated_at = datetime('now') WHERE id = 'adcad446-cb04-4847-8ebb-7aa0dcaa429b' AND title = 'Iconic chair';
UPDATE videos SET title = 'Money Habit', updated_at = datetime('now') WHERE id = '793fc9a4-73c4-4e5b-a042-974fbd7653b7' AND title = 'Money habit';
UPDATE videos SET title = 'Money Required to Live', updated_at = datetime('now') WHERE id = '335e1202-b823-4de2-8fa3-4a32ef7e7f9a' AND title = 'Money required to live';
UPDATE videos SET title = 'Multiple Short Questions', updated_at = datetime('now') WHERE id = '266368cb-3464-40de-8a12-964d573c177c' AND title = 'Multiple short questions';
UPDATE videos SET title = 'Queen Size Bed', updated_at = datetime('now') WHERE id = '9b5ce7c6-c5f1-44d9-8df8-9cfca33ec0e0' AND title = 'Queen size bed';
UPDATE videos SET title = 'Red Flag in Partner', updated_at = datetime('now') WHERE id = '4c48750e-c24c-4c86-b51a-db844020d833' AND title = 'Red flag in partner';
UPDATE videos SET title = 'Sage Velvet Sofa', updated_at = datetime('now') WHERE id = '6d09d894-c952-457f-bbba-9ddc3fa12008' AND title = 'Sage velvet sofa';
UPDATE videos SET title = 'Acceptable vs Taboo', updated_at = datetime('now') WHERE id = '6e779b31-6330-4dfe-8583-b199ee571376' AND title = 'Acceptable vs taboo';
UPDATE videos SET title = 'Steelcase V2 Chair', updated_at = datetime('now') WHERE id = 'dee594ce-8e5a-430a-8dd7-6c80b6462568' AND title = 'Steelcase V2 chair';
UPDATE videos SET title = 'When You Are Broke', updated_at = datetime('now') WHERE id = '6127bb44-4ef0-4593-93e5-0c2920b9b873' AND title = 'When you are broke';
UPDATE videos SET title = 'When You Can’t Afford', updated_at = datetime('now') WHERE id = '28cc32db-faf8-473b-be16-0b69ab288aaa' AND title = 'When you can’t afford';

-- 5. Categories, from each brand's own website (they were empty). YourPlug and FyndFlow are left empty: their business is not confirmed.
UPDATE videos SET category = 'Home fragrance', updated_at = datetime('now') WHERE id = 'ba7cc955-7718-43ae-8401-49f620dd6b1c' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Home fragrance', updated_at = datetime('now') WHERE id = 'e00ef19f-04ee-41fb-aaf8-94ea1990914b' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Home fragrance', updated_at = datetime('now') WHERE id = '758d26f7-1068-4a2b-be19-2647e635dd6e' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Home fragrance', updated_at = datetime('now') WHERE id = '78c402af-72ee-435c-9592-85793b43a6b8' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Home fragrance', updated_at = datetime('now') WHERE id = 'a84f1350-4277-43fc-9462-8f9068b5b198' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Home fragrance', updated_at = datetime('now') WHERE id = '0422c6ea-eb72-4592-91e6-29e65c09d2fa' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Food and drink', updated_at = datetime('now') WHERE id = 'bf1c7f87-d512-442a-bb1a-4ec2d5e238e1' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Food and drink', updated_at = datetime('now') WHERE id = '76f813e1-6cc1-417f-88b5-4e1a129bbaa7' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Food and drink', updated_at = datetime('now') WHERE id = '82ad03be-52e5-488b-b3ca-540f7775fc83' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Food and drink', updated_at = datetime('now') WHERE id = 'd1c0c44b-eca3-47f1-a080-10bbf98d202e' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Food and drink', updated_at = datetime('now') WHERE id = '51f35f1c-0cd2-4d90-8a0d-2ef8a5f8511e' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Food and drink', updated_at = datetime('now') WHERE id = '3c3799fa-0e6a-42f9-b391-f7e97ca2b81e' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = 'e9df1314-c4c8-4fc5-8ab5-6bd1fa4d015b' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = '5d2277b3-04f0-4cde-bd15-ac76e43de085' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = '6e07f2aa-e090-4a2c-b3fc-5b2cef642869' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = '5806220d-165a-44f0-a6a6-c95d50305935' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = '80a98cfc-286a-4702-ac4a-e9d075c6f351' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = '0997d3ba-62e9-490f-a3f6-06cae0bc5688' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Apparel', updated_at = datetime('now') WHERE id = 'e6fae07e-b60d-4302-b44d-95a7a24c83c5' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '09b10369-02b8-4f86-80a0-176aeba78147' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = 'b5afe863-6495-4a19-8455-bfab048537fe' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '2661ca80-d435-411c-ae3e-aaecf0345753' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '301ecd83-2bea-4a69-b8c5-ac095b11cec5' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '21de9fdf-d905-4ca5-8443-9f59ca550d73' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = 'c14ac8c0-dc11-48b5-8646-03f1926b8117' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '017201cd-b501-43b3-83b0-2a66c601d689' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '6203d1a6-8952-4309-b1aa-7bb5393180c8' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '16488ffa-f595-4cdf-b0e5-312778b2c0cc' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '9e87ad53-ee6d-4052-bbee-ae8bf31be02d' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '12ffb1af-9379-49e7-83ea-4352a382cc89' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = 'ad1f5ae5-48c1-437e-ad10-99dbe2b0dcc7' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '589336a5-64e3-4c41-8570-437578f2a553' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Health and wellness', updated_at = datetime('now') WHERE id = '977f1c80-f159-4c67-9231-70e449927ba8' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'eff4f05d-66f1-43d4-a4b7-e12c202ec371' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '0a886b20-fb9b-4182-b393-4366cad5c1ee' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '9b3e9a16-ddb8-4ffa-96b8-12181b18fbc2' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '9157fef0-f765-406d-ab18-08e792244858' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '947483cd-af63-4d83-8967-03a2a05e1dd1' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'bf009886-0b5e-496e-81f6-2c76dac6a4a1' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '3b373dc5-ac6e-40b8-8ffb-9518ecac50bc' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '3c75a338-210d-4fe3-9d4f-27a5a43fd20d' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'b6967988-93d3-4186-86fb-95687baf91e6' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '5cb6798a-1215-4b5e-8066-f9405f2554a6' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '233716c3-cd30-472a-add0-f41ea55376c2' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'fe75a867-3c0a-4629-992c-d807af5caaa9' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'aa4fd3d5-5751-46ab-8394-ad7191ac9cfe' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'cf78d512-64cf-4fb5-9ce0-c533b04d83aa' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'dab45531-b41a-4c61-9492-66d979ca1041' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '51ffe66b-3e4c-4c67-8554-b70e509a965f' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '95395194-26af-47c5-b023-300805c2ec39' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'c551da16-04ce-46c9-abd6-bc15949fae87' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'c70546d3-8dee-4da1-92c0-603486c01099' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '150df42b-7e2b-4036-b813-f78202e15c9a' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '8fded515-1ac3-49c6-8b1e-d2c68a1ecb31' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '49843b3d-d118-4095-8c5b-c2451b6083f6' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '3d653f84-621f-46cf-9862-7f3d89b78b39' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'b81aaede-1e6d-4183-a31c-70f3fbcd64ce' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '46ab856d-5b33-453d-8327-931eef0fe6e2' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'adcad446-cb04-4847-8ebb-7aa0dcaa429b' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '793fc9a4-73c4-4e5b-a042-974fbd7653b7' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '335e1202-b823-4de2-8fa3-4a32ef7e7f9a' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '266368cb-3464-40de-8a12-964d573c177c' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '9b5ce7c6-c5f1-44d9-8df8-9cfca33ec0e0' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '4c48750e-c24c-4c86-b51a-db844020d833' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '6d09d894-c952-457f-bbba-9ddc3fa12008' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '6e779b31-6330-4dfe-8583-b199ee571376' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'dee594ce-8e5a-430a-8dd7-6c80b6462568' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '18163d9a-ab8a-4395-8360-2bfe6a9aec0e' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '6127bb44-4ef0-4593-93e5-0c2920b9b873' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '28cc32db-faf8-473b-be16-0b69ab288aaa' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '64b4d319-0f14-4ca0-956b-4d6cf3dc50d9' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '63f1abe7-2ae3-4620-93d3-e3e4cd8b63c7' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'fecbc844-3edc-46da-87ac-e5dc2065c6c5' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '471c23bb-28ac-4d28-9576-34a5c192dbbb' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '2c702ef0-68cc-48fb-a30e-d6542b562d04' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'aba7d0f9-10cb-47a8-92de-02abe80cd477' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'f652ded6-d63d-4bd9-9dea-d8dba2e797cd' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'ddddaf18-d209-4127-a4d6-39ba3d9b8189' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '2ba18c08-9616-45ea-b652-8931052e9e5f' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '3096636b-9933-4613-99fb-9e14352d53fc' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'c3a4134b-4017-4e8a-b0e6-35fbc362f7c9' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '289aff18-a955-41c8-a3cf-31e1fd1ee753' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '4a7c6838-aa11-47dd-89b4-799de9c98652' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '39e87937-a8e5-477f-bb4f-316adad7763f' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '75e26305-e96b-411f-adac-3b4700cc0377' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '3dd3bf78-38f2-4d02-9c66-6e9a4b69cf39' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'f128f9bc-dbd3-4336-b595-cbfc9b4627a9' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '7489d926-0592-4484-846d-b9f4535c4b9f' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '8dfd921b-cd07-4bdf-a0af-9dabaaed6ae0' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'a0f780e9-9072-4367-9398-a46dcaec7cc2' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Events and community', updated_at = datetime('now') WHERE id = 'd9b6fb2b-4840-46fb-b3f3-2556034a3584' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Audio gear', updated_at = datetime('now') WHERE id = '40bfe8f1-9a6b-48ac-bce5-14fbac17272f' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '6bac4593-a03f-4a85-8646-8789d7104a7a' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '9cf25e77-d66a-43e7-a306-f477f3d809ec' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '41f9bf61-adbd-4d8b-a07d-739cc51ea41a' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'ffa6ec12-f0e1-4af4-8b86-532a6c3f9939' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '2646f813-b88c-4dd4-9df1-d27e55ee6ea7' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = 'a79a3a70-2bc0-4797-90ac-f8e28d5c6534' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '736d4c3f-85b8-4f25-841c-8d2c0fb699b8' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '7ac088b1-0239-41a4-8374-d5142b2788ff' AND (category IS NULL OR category = '');
UPDATE videos SET category = 'Pre-owned marketplace', updated_at = datetime('now') WHERE id = '78d5b85a-0a0a-4001-be39-cec6045badfd' AND (category IS NULL OR category = '');

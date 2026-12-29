-- VAIDAHI - run ONCE in Supabase > SQL Editor.
-- (needs add-category.sql and add-itinerary.sql run before; the 3 pilgrimage cards must exist)
-- 1) New price line on all cards  2) day-by-day itineraries for the 3 pilgrimage cards.
alter table packages add column if not exists itinerary text;

update packages set price_note = '₹19 – ₹22 per km · toll extra · food & stay not included'
 where price_note like '₹19 – ₹22 per km%';

-- Pandharpur: example from Pune (209 km one way = 418 km round trip x 19-22) is about 7,900 - 9,200
update packages set price_note = 'About ₹7,900 – ₹9,200 from Pune (round trip) · toll extra · food & stay not included'
 where title = 'Pandharpur Darshan';

update packages set itinerary =
'Day 1 - Pandharpur Darshan
Morning: Pickup from your location in the A/C Ertiga and drive to Pandharpur (night travel possible if you prefer an early start)
Morning: Darshan at Shri Vitthal Rukmini Temple
Morning: Pundalik Temple on the Chandrabhaga river
Afternoon: Sant Namdev Maharaj Mandir, Padmavati Mata Mandir and Kala Maruti Mandir
Evening: Gopalpur - Shri Gopalkrishna Temple and Vishnupad Temple
Evening: Kaikadi Maharaj Math and ISKCON Pandharpur
Evening: Return journey and drop at your location'
where title = 'Pandharpur Darshan';

update packages set itinerary =
'Day 1 - Akkalkot Darshan
Morning: Pickup from your location in the A/C Ertiga and drive to Akkalkot
Morning: Darshan at Shri Swami Samarth Samadhi Math
Afternoon: Vatavruksha Swami Maharaj Devasthan
Afternoon: Khandoba Mandir (Swami Samarth Aganan Sthan) and Guru Mandir (Balappa Maharaj Math)
Evening: Shri Mallikarjun Temple and Ekmukhi Datta Mandir
Evening: Return journey and drop at your location'
where title = 'Akkalkot Darshan';

update packages set itinerary =
'Day 1 - Shirdi Darshan
Morning: Pickup from your location in the A/C Ertiga and drive to Shirdi
Morning: Darshan at Sai Baba Samadhi Mandir
Afternoon: Dwarkamai, Chavadi, Gurusthan and Lendi Baug
Afternoon: Khandoba Mandir and Hanuman Mandir
Evening: Sai Heritage Village
Evening: Return journey and drop at your location
Optional: Extend the trip to Shani Shingnapur or Nashik (Trimbakeshwar) on request'
where title = 'Shirdi Darshan';

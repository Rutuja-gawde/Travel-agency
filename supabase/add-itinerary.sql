-- VAIDAHI - adds an Itinerary field to packages and fills in the 3 pilgrimage cards.
-- Run ONCE in Supabase > SQL Editor (after add-category.sql and add-pilgrimage-packages.sql).
-- The "View itinerary" button only shows on cards that have an itinerary. Edit later from /admin.
alter table packages add column if not exists itinerary text;

update packages set itinerary =
'Day 1: Pickup from your location in the A/C Ertiga and drive to Pandharpur (night travel possible if you prefer)
Day 1: Darshan at Shri Vitthal Rukmini Temple
Day 1: Pundalik Temple on the Chandrabhaga river
Day 1: Sant Namdev Maharaj Mandir, Padmavati Mata Mandir and Kala Maruti Mandir
Day 1: Gopalpur: Shri Gopalkrishna Temple and Vishnupad Temple
Day 1: Kaikadi Maharaj Math and ISKCON Pandharpur
Last day: Return journey and drop at your location'
where title = 'Pandharpur Darshan';

update packages set itinerary =
'Day 1: Pickup from your location in the A/C Ertiga and drive to Akkalkot
Day 1: Darshan at Shri Swami Samarth Samadhi Math
Day 1: Vatavruksha Swami Maharaj Devasthan
Day 1: Khandoba Mandir (Swami Samarth Aganan Sthan) and Guru Mandir (Balappa Maharaj Math)
Day 1: Shri Mallikarjun Temple and Ekmukhi Datta Mandir
Last day: Return journey and drop at your location'
where title = 'Akkalkot Darshan';

update packages set itinerary =
'Day 1: Pickup from your location in the A/C Ertiga and drive to Shirdi
Day 1: Darshan at Sai Baba Samadhi Mandir
Day 1: Dwarkamai, Chavadi, Gurusthan and Lendi Baug
Day 1: Khandoba Mandir and Hanuman Mandir
Day 1: Sai Heritage Village
Optional: Extend the trip to Shani Shingnapur or Nashik (Trimbakeshwar) on request
Last day: Return journey and drop at your location'
where title = 'Shirdi Darshan';

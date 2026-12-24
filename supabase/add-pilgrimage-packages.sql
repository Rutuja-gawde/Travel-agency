-- VAIDAHI - Pilgrimage Yatra cards: Pandharpur, Akkalkot, Shirdi.
-- Run ONCE in Supabase > SQL Editor, AFTER add-category.sql. Edit anything later from /admin.
-- Optional: remove the generic starter cards first:
-- delete from packages where title in ('Pilgrimage Yatra','Family Tour','Weekend Getaway','Outstation Cab');
insert into packages (title, category, emoji, duration, description, price_note, sort_order) values
('Pandharpur Darshan', 'Pilgrimage Yatra', '🛕', '1–2 days',
 'Visit the holy town of Pandharpur in a comfortable A/C Ertiga with the owner as your driver, with night travel possible. Darshan of Shri Vitthal Rukmini Temple, then the nearby places: Pundalik Temple on the Chandrabhaga river, Sant Namdev Maharaj Mandir, Padmavati Mata Mandir, Kala Maruti Mandir, Kaikadi Maharaj Math, Gopalpur''s Shri Gopalkrishna Temple and Vishnupad Temple, and ISKCON Pandharpur. Pickup and drop from your location. Up to 7 passengers.',
 '₹19 – ₹22 per km + toll charges as per actual', 1),
('Akkalkot Darshan', 'Pilgrimage Yatra', '🙏', '1–2 days',
 'Darshan at Akkalkot, the home of Shri Swami Samarth Maharaj, in a comfortable A/C Ertiga with the owner as your driver. Visit Shri Swami Samarth Samadhi Math, Vatavruksha Swami Maharaj Devasthan, Khandoba Mandir (Swami Samarth Aganan Sthan), Guru Mandir (Balappa Maharaj Math), Shri Mallikarjun Temple and Ekmukhi Datta Mandir. Pickup and drop from your location. Up to 7 passengers; night travel possible.',
 '₹19 – ₹22 per km + toll charges as per actual', 2),
('Shirdi Darshan', 'Pilgrimage Yatra', '🕉️', '1–2 days',
 'Travel to Shirdi in a comfortable A/C Ertiga with the owner as your driver. Darshan at the Sai Baba Samadhi Mandir complex including Dwarkamai, Chavadi, Gurusthan and Lendi Baug, along with Khandoba Mandir, Hanuman Mandir and Sai Heritage Village. Trips can be extended to nearby places such as Shani Shingnapur and Nashik (Trimbakeshwar) on request. Pickup and drop from your location. Up to 7 passengers; night travel possible.',
 '₹19 – ₹22 per km + toll charges as per actual', 3);
# Exercise 3 - Patterns and MongoDB

## Queries

**Three** - `find({"after_mood": {"$in": positive_moods}})`
Uses `$in` to get every entry where the after_mood is one of the moods in the positive_moods list (happy, calm, serene, well). Neutral is left out of both lists since it is neither positive nor negative. The positive_moods list is also sent back so the client knows which moods to expect.

**Four** - `find().sort("event_name", 1)`
An empty find gets all the entries, then `.sort("event_name", 1)` puts them in alphabetical order by event name (1 = ascending).

**Five** - `find({"day": {"$in": ["Monday", "Tuesday"]}}).sort("event_affect_strength", 1)`
`$in` keeps only the entries whose day is Monday or Tuesday, then they are sorted from lowest to highest event_affect_strength.

**Six** - `find({"start_mood": {"$in": negative_moods}, "after_mood": {"$in": negative_moods}}).sort("weather", 1)`
Two conditions in the same filter object act like an AND, so both start_mood and after_mood have to be in the negative_moods list (sad, angry, anxious, moody, hurt). The results are sorted alphabetically by weather.

## Visualizations

All four visualizations are interactive: hovering over any dot makes it bigger and shows that entry's details in the text at the bottom. There is no title text until you hover, and it clears again when the mouse moves away.

**Three - Mood Columns**
Each positive mood gets its own column and colour, and the dots stack up from the bottom like a bar chart, so you can see which positive mood shows up the most. Hovering over a dot shows its mood, event and after mood strength.

**Four - Event Rows**
Every event gets its own row with a little wave in it. The dot's opacity is the after_mood_strength, so brighter dots mean people felt their after mood more strongly. Long rows are the more popular events. Hovering over a dot makes it bigger and shows that dots after mood, the row's event name and the after mood strength at the bottom, so you can tell which row is which.

**Five - Strength Sizes**
The dot size is the event_affect_strength, and because the query is sorted by strength the dots grow from small to big as you read down. Green is Monday and pink is Tuesday, so you can compare the two days. Hovering over a dot shows its day, event and exact affect strength.

**Six - Weather Rings**
Each weather type is a ring around the centre with its own colour (sunny is yellow, snowing is white, etc.). Bigger rings don't mean more entries, they're just ordered by the weather list. Hovering over a dot makes it bigger and shows the weather, the mood change, the event and the after mood strength at the bottom.

## Screenshots

**Three - Mood Columns** (hovering over a dot)

<img src="screenshots/three.png">

**Four - Event Rows** (hovering over a dot)

<img src="screenshots/four.png">

**Five - Strength Sizes** (hovering over a dot)

<img src="screenshots/five.png">

**Six - Weather Rings** (hovering over a dot)

<img src="screenshots/six.png">

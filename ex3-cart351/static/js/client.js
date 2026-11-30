/* PLEASE DO NOT CHANGE THIS FRAMEWORK ....
the get requests are all implemented and working ... 
so there is no need to alter ANY of the existing code: 
rather you just ADD your own ... */

window.onload = function () {
  document.querySelector("#queryChoice").selectedIndex = 0;
  //create once :)
  let description = document.querySelector("#Ex4_title");
  //array to hold the dataPoints
  let dataPoints = [];

  // /**** GeT THE DATA initially :: default view *******/
  // /*** no need to change this one  **/
  runQueryDefault("onload");

  /***** Get the data from drop down selection ****/
  let querySelectDropDown = document.querySelector("#queryChoice");

  querySelectDropDown.onchange = function () {
    console.log(this.value);
    let copyVal = this.value;
    console.log(copyVal);
    runQuery(copyVal);
  };

  /******************* RUN QUERY***************************  */
  async function runQuery(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);

      //reset the
      document.querySelector("#childOne").innerHTML = "";
      description.textContent = "";
      document.querySelector("#parent-wrapper").style.background =
        "rgba(51,102,255,.2)";

      switch (queryPath) {
        case "default": {
          displayAsDefault(resJSON);
          break;
        }
        case "one": {
          //sabine done
          displayInCirclularPattern(resJSON);
          break;
        }
        case "two": {
          //sabine done
          displayByGroups(resJSON, "weather", "eventName");
          break;
        }
        /***** TO DO FOR EXERCISE 4 *************************
         ** 1: Once you have implemented the mongodb query in server.py,
         ** you will receive it from the get request (THE FETCH HAS ALREADY BEEN IMPLEMENTED:: SEE ABOVE) 
         ** and will automatically will enter into the correct select case
         **  - based on the value that the user chose from the drop down list...)
         ** You need to design and call a custom display function FOR EACH query that you construct ...
         ** 4 queries - I want 4 UNIQUE display functions - you can use the ones I created
         ** as inspiration ONLY - DO NOT just copy and change colors ... experiment, explore, change ...
         ** you can create your own custom objects - but NO images, video or sound... (will get 0).
         ** bonus: if your visualizations(s) are interactive or animate.
         ****/
        case "three": {
          console.log("three")
          displayMoodColumns(resJSON);
          break;
        }
        case "four": {
          console.log("four")
          displayEventRows(resJSON);
          break;
        }

        case "five": {
          console.log("five")
          displayStrengthSizes(resJSON);
          break;
        }
        case "six": {
          console.log("six")
          displayWeatherRings(resJSON);
          break;
        }
        default: {
          console.log("default case");
          break;
        }
      } //switch
    } catch (err) {
      console.log(err);
    }
  }
  //will make a get request for the data ...

  /******************* RUN DEFAULT QUERY***************************  */
  async function runQueryDefault(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);
      displayAsDefault(resJSON);
    } catch (err) {
      console.log(err);
    }
  }
  /*******************DISPLAY AS GROUP****************************/

  function displayByGroups(resultObj, propOne, propTwo) {
    dataPoints = [];
    let finalHeight = 0;
    //order by WEATHER and Have the event names as the color  ....

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(51, 153, 102,1)";
    description.textContent = "BY WEATHER AND ALSO HAVE EVENT NAMES {COLOR}";
    description.style.color = "rgb(179, 230, 204)";

    let coloredEvents = {};
    let resultSet = resultObj.results;

    //reget
    let possibleEvents = resultObj.events;
    let possibleColors = [
      "rgb(198, 236, 217)",
      "rgb(179, 230, 204)",
      "rgb(159, 223, 190)",
      "rgb(140, 217, 177)",
      "rgb(121, 210, 164)",
      "rgb(102, 204, 151)",
      "rgb(83, 198, 138)",
      "rgb(64, 191, 125)",
      "rgb(255, 204, 179)",
      "rgb(255, 170, 128)",
      "rgb(255, 153, 102)",
      "rgb(255, 136, 77)",
      "rgb(255, 119, 51)",
      "rgb(255, 102, 26)",
      "rgb(255, 85, 0)",
      "rgb(230, 77, 0)",
      "rgb(204, 68, 0)",
    ];

    for (let i = 0; i < possibleColors.length; i++) {
      coloredEvents[possibleEvents[i]] = possibleColors[i];
    }

    let offsetX = 20;
    let offsetY = 150;
    // find the weather of the first one ...
    let currentGroup = resultSet[0][propOne];
    console.log(currentGroup);
    let xPos = offsetX;
    let yPos = offsetY;

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the EVENT ...
          coloredEvents[resultSet[i].event_name],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );

      /** check if we have changed group ***/
      if (resultSet[i][propOne] !== currentGroup) {
        //update
        currentGroup = resultSet[i][propOne];
        offsetX += 150;
        offsetY = 150;
        xPos = offsetX;
        yPos = offsetY;
      }
      // if not just keep on....
      else {
        if (i % 10 === 0 && i !== 0) {
          xPos = offsetX;
          yPos = yPos + 15;
        } else {
          xPos = xPos + 15;
        }
      } //end outer else

      dataPoints[i].update(xPos, yPos);
      finalHeight = yPos;
    } //for

    document.querySelector("#childOne").style.height = `${finalHeight + 20}px`;
  } //function

  /*****************DISPLAY IN CIRCUlAR PATTERN:: <ONE>******************************/
  function displayInCirclularPattern(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    //for circle drawing
    let angle = 0;
    let centerX = window.innerWidth / 2;
    let centerY = 350;

    let scalar = 300;
    let yHeight = Math.cos(angle) * scalar + centerY;

    let resultSet = resultOBj.results;
    let coloredMoods = {};

    let possibleMoods = resultOBj.moods;
    let possibleColors = [
      "rgba(0, 64, 255,.5)",
      "rgba(26, 83, 255,.5)",
      "rgba(51, 102, 255,.7)",
      "rgba(51, 102, 255,.4)",
      "rgba(77, 121,255,.6)",
      "rgba(102, 140, 255,.6)",
      "rgba(128, 159, 255,.4)",
      "rgba(153, 179, 255,.3)",
      "rgba(179, 198, 255,.6)",
      "rgba(204, 217, 255,.4)",
    ];

    for (let i = 0; i < possibleMoods.length; i++) {
      coloredMoods[possibleMoods[i]] = possibleColors[i];
    }

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(0, 26, 102,1)";
    description.textContent = "BY AFTER MOOD";
    description.style.color = "rgba(0, 64, 255,.5)";

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ...
          coloredMoods[resultSet[i].after_mood],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );
      /*** circle drawing ***/
      xPos = Math.sin(angle) * scalar + centerX;
      yPos = Math.cos(angle) * scalar + centerY;
      angle += 0.13;

      if (angle > 2 * Math.PI) {
        angle = 0;
        scalar -= 20;
      }
      dataPoints[i].update(xPos, yPos);
    } //for

    document.querySelector("#childOne").style.height = `${yHeight}px`;
  } //function

  /*****************DISPLAY AS DEFAULT GRID :: AT ONLOAD ******************************/
  function displayAsDefault(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    const NUM_COLS = 50;
    const CELL_SIZE = 20;
    let coloredDays = {};
    let resultSet = resultOBj.results;
    possibleDays = resultOBj.days;
    /*
  1: get the array of days (the second entry in the resultOBj)
  2: for each possible day (7)  - create a key value pair -> day: color and put in the
  coloredDays object
  */
    console.log(possibleDays);
    let possibleColors = [
      "rgb(255, 102, 153)",
      "rgb(255, 77, 136)",
      "rgb(255, 51, 119)",
      "rgb(255, 26, 102)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
    ];

    for (let i = 0; i < possibleDays.length; i++) {
      coloredDays[possibleDays[i]] = possibleColors[i];
    }
/* for through each result
1: create a new MyDataPoint object and pass the properties from the db result entry to the object constructor
2: set the color using the coloredDays object associated with the resultSet[i].day
3:  put into the dataPoints array.
**/
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(255,0,0,.4)";
    description.textContent = "DEfAULT CASE";
    description.style.color = "rgb(255, 0, 85)";

    //last  element is the helper array...
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].evnet_name,
          //map to the day ...
          coloredDays[resultSet[i].day],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point"
        )
      );

      /** this code is rather brittle - but does the job for now .. draw a grid of data points ..
//*** drawing a grid ****/
      if (i % NUM_COLS === 0) {
        //reset x and inc y (go to next row)
        xPos = 0;
        yPos += CELL_SIZE;
      } else {
        //just move along in the column
        xPos += CELL_SIZE;
      }
      //update the position of the data point...
      dataPoints[i].update(xPos, yPos);
    } //for
    document.querySelector("#childOne").style.height = `${yPos + CELL_SIZE}px`;
  } //function

  /***********************************************/

  //hover helper used by three-six: grow the dot and show its info at the bottom,
  //then clear it again when the mouse leaves
  function addHover(point, hoverText) {
    point.container.onmouseover = function () {
      point.container.style.transform = "scale(2)";
      point.container.style.zIndex = 10;
      description.textContent = hoverText;
    };
    point.container.onmouseout = function () {
      point.container.style.transform = "scale(1)";
      point.container.style.zIndex = "";
      description.textContent = "";
    };
  }

  function displayMoodColumns(resultObj) {
    dataPoints = [];
    let resultSet = resultObj.results;
    let moods = resultObj.moods;
    let colors = ["rgb(255, 214, 0)", "rgb(120, 200, 255)", "rgb(180, 140, 255)", "rgb(120, 230, 120)"];
    let counts = [0, 0, 0, 0];

    document.querySelector("#parent-wrapper").style.background = "rgb(40, 40, 60)";
    description.style.color = "rgb(255, 214, 0)";

    let maxY = 0;
    for (let i = 0; i < resultSet.length; i++) {
      let m = moods.indexOf(resultSet[i].after_mood);
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          colors[m],
          document.querySelector("#childOne"),
          "point_two"
        )
      );
      let col = counts[m] % 8;
      let row = Math.floor(counts[m] / 8);
      let x = 50 + m * 200 + col * 14;
      let y = 400 - row * 14;
      dataPoints[i].update(x, y);
      let p3 = dataPoints[i];
      addHover(p3, p3.after_mood + " | " + p3.event_name + " | strength " + p3.am_strength);
      counts[m]++;
      if (row * 14 > maxY) {
        maxY = row * 14;
      }
    }
    for (let i = 0; i < dataPoints.length; i++) {
      dataPoints[i].update(dataPoints[i].x, dataPoints[i].y - 400 + maxY + 20);
    }
    document.querySelector("#childOne").style.height = `${maxY + 50}px`;
  }

  function displayEventRows(resultObj) {
    dataPoints = [];
    let resultSet = resultObj.results;

    document.querySelector("#parent-wrapper").style.background = "rgb(255, 245, 230)";
    description.style.color = "rgb(150, 60, 0)";

    let currentEvent = "";
    let row = -1;
    let x = 0;
    for (let i = 0; i < resultSet.length; i++) {
      if (resultSet[i].event_name !== currentEvent) {
        currentEvent = resultSet[i].event_name;
        row++;
        x = 0;
      }
      let alpha = resultSet[i].after_mood_strength / 10;
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          `rgba(230, 90, 0, ${alpha})`,
          document.querySelector("#childOne"),
          "point_two"
        )
      );
      dataPoints[i].update(x * 12, row * 30 + Math.sin(x / 3) * 6);
      let p4 = dataPoints[i];
      addHover(p4, p4.after_mood + " | " + p4.event_name + " | strength " + p4.am_strength);
      x++;
    }
    document.querySelector("#childOne").style.height = `${(row + 1) * 30 + 20}px`;
  }

  function displayStrengthSizes(resultObj) {
    dataPoints = [];
    let resultSet = resultObj.results;

    document.querySelector("#parent-wrapper").style.background = "rgb(10, 30, 20)";
    description.style.color = "rgb(150, 255, 180)";

    let x = 0;
    let y = 0;
    let rowHeight = 0;
    let maxWidth = window.innerWidth - 150;
    for (let i = 0; i < resultSet.length; i++) {
      let color = "rgb(255, 120, 180)";
      if (resultSet[i].day === "Monday") {
        color = "rgb(100, 230, 140)";
      }
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          color,
          document.querySelector("#childOne"),
          "point_two"
        )
      );
      let size = resultSet[i].event_affect_strength * 4;
      dataPoints[i].container.style.width = size + "px";
      dataPoints[i].container.style.height = size + "px";
      dataPoints[i].container.style.borderRadius = "50%";
      if (x + size > maxWidth) {
        x = 0;
        y += rowHeight + 4;
        rowHeight = 0;
      }
      dataPoints[i].update(x, y);
      let p5 = dataPoints[i];
      addHover(p5, p5.day + " | " + p5.event_name + " | affect strength " + p5.event_affect_strength);
      x += size + 4;
      if (size > rowHeight) {
        rowHeight = size;
      }
    }
    document.querySelector("#childOne").style.height = `${y + rowHeight + 20}px`;
  }

  function displayWeatherRings(resultObj) {
    dataPoints = [];
    let resultSet = resultObj.results;
    let weatherList = resultObj.weather;
    let colors = ["rgb(80, 80, 120)", "rgb(60, 120, 200)", "rgb(255, 200, 0)", "rgb(170, 170, 170)", "rgb(150, 220, 255)", "rgb(255, 255, 255)", "rgb(110, 110, 110)", "rgb(200, 190, 220)"];

    document.querySelector("#parent-wrapper").style.background = "rgb(20, 10, 25)";
    description.style.color = "rgb(200, 190, 220)";

    let centerX = window.innerWidth / 2 - 40;
    let centerY = 330;
    let currentWeather = resultSet.length > 0 ? resultSet[0].weather : "";
    let groupStart = 0;
    let groupSize = 0;
    for (let i = 0; i < resultSet.length; i++) {
      if (resultSet[i].weather !== currentWeather) {
        currentWeather = resultSet[i].weather;
        groupStart = i;
      }
      groupSize = 0;
      for (let j = groupStart; j < resultSet.length && resultSet[j].weather === currentWeather; j++) {
        groupSize++;
      }
      let w = weatherList.indexOf(currentWeather);
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          colors[w],
          document.querySelector("#childOne"),
          "point_two"
        )
      );
      let angle = ((i - groupStart) / groupSize) * Math.PI * 2;
      let radius = 40 + w * 35;
      dataPoints[i].update(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
      let p6 = dataPoints[i];
      addHover(p6, p6.weather + " | " + p6.start_mood + " -> " + p6.after_mood + " | " + p6.event_name + " | strength " + p6.am_strength);
    }
    document.querySelector("#childOne").style.height = "680px";
  }
};

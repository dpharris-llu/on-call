// x and y are percentages of the uncropped photograph. Tags connect evidence to plans.
const scenes = [
  [
    "Living room",
    "bed-1.jpg",
    1254,
    627,
    `22|51|Sofa|Upholstered cushions cover the couch.|Does Mateo sleep here sometimes?|Only when his cousins stay over.|context
32|20|Family photographs|A group portrait hangs above the sofa.|Who helps you on school mornings?|My sister gets Mateo ready while I’m at work. She wants to learn the asthma plan too.|support
58|68|Candle|A candle sits on the table.|When do you use it?|It’s scented. I light it after dinner. Sometimes the smell bothers him.|irritant
80|57|Air cleaner|A small air cleaner stands near the window.|How is it working for you?|My sister gave it to us. We’re saving for a new filter.|support
54|79|Notebook|A notebook and pen lie on the coffee table.|Would you like to tell me about the notebook?|We write down night coughs. Two nights after this rain, but he also coughed last week when it was dry.|care
59|29|Courtyard window|The window faces another apartment building.|What comes in when you open it?|Sometimes the smell of someone smoking outside. Nobody smokes in our home.|irritant
91|33|Television|The television is off.|What does Mateo watch?|He likes watching games with his aunt.|context
33|85|Rug|A woven rug sits under the table.|How do you look after the rug?|We borrow my sister’s vacuum. I haven’t noticed a pattern with the rug.|context`,
  ],
  [
    "Kitchen",
    "kitchen-0.jpg",
    1254,
    627,
    `13|63|Gas range|The stove has gas burners.|When is the kitchen busiest?|We cook dinner here most nights. Mateo does homework nearby.|irritant
14|19|Range hood|A hood sits above the stove. Its light is on.|How well does the fan work?|The light works. I can’t hear the fan anymore.|irritant
58|48|Spray bottle|A cleaning spray is beside the sink.|What is cleaning time like?|He says the spray makes his throat tickle. We could try something without fragrance.|irritant
90|30|Calendar|A calendar hangs on the refrigerator.|May we talk about the schedule?|I leave at six. I lose pay for daytime visits and we share one car.|access
87|63|School notice|A school notice is on the fridge.|Would you like to share what the school needs?|The nurse asked for a current asthma action plan. Can the clinic help?|care
72|53|Lunch bag|A packed lunch bag sits on the counter.|Who packs lunches?|Mateo likes picking fruit for everyone.|context
32|51|Fruit bowl|Fresh fruit sits on the counter.|What does he like?|He likes oranges best.|context
51|39|Sink|The counter around the faucet is dry.|Any trouble with leaks here?|No, the sink has been fine.|context`,
  ],
  [
    "Bath & laundry",
    "kitchen-1.jpg",
    1254,
    627,
    `44|8|Air vent|A grille is high on the bathroom wall.|What happens after showers?|It stays steamy for hours even with the switch on.|damp
15|23|Window|The bathroom window is frosted.|Does the window open?|It sticks. We asked about it last month.|damp
25|74|Tub edge|There are dark marks along the tub seam.|How long have those marks been there?|They came back after cleaning. I don’t know what they are.|damp
87|45|Detergent|A laundry bottle stands beside the washer.|Any concerns about laundry products?|This one smells very strong. We could try an unscented one.|irritant
76|72|Washer|The machine door is closed.|Any leaks around the machines?|No. The floor is usually dry here.|context
94|51|Towels|Two towels hang near the laundry area.|How long do towels take to dry?|Longer on wet days. Sometimes overnight.|damp
49|54|Hand soap|A pump bottle sits beside the basin.|What is that bottle?|Plain hand soap.|context`,
  ],
  [
    "Mateo’s room",
    "bed-0.jpg",
    1254,
    627,
    `39|6|Ceiling corner|A brown stain runs down the ceiling seam.|When did you notice that stain?|It came back after the rain. They painted over it last year.|damp
15|74|Wall below sill|Paint is discolored beneath the window.|What happens here when it rains?|That wall gets wet. I worry a complaint could cost us our home. Please don’t call the landlord.|damp
25|61|Blue towel|A towel hangs over the sill.|What is the towel for?|It catches the water after a storm. I’m up checking the wall and listening to his breathing.|damp
66|62|Inhaler|A blue inhaler is visible. Its color cannot establish what it contains.|May we talk about getting refills?|Last time the refill waited nine days. My shift ends after the pharmacy closes. Could someone ask about delivery?|access
85|76|School bag|A closed backpack rests by the bed.|What support does Mateo have at school?|The nurse knows him. I’d like help getting her an updated plan.|care
79|87|Soccer ball|A soccer ball rests by the backpack.|What does he enjoy doing?|He wants to keep playing soccer with his aunt. We need a way to get to the park after rain.|play
50|58|Teddy bear|A stuffed bear rests on the pillow.|What helps him settle at bedtime?|He takes that bear everywhere. It’s washable.|context
43|78|Bedding|There is a folded blanket and a blue quilt.|What do you notice at bedtime?|Some nights he coughs after lying down. It worries me.|care
52|29|Sports poster|A football poster hangs over the bed.|Does he play football?|He watches it. Soccer is his game.|context
69|94|Carpet|Carpet covers the floor beside the bed.|Has water reached the carpet?|It felt damp by the window yesterday.|damp`,
  ],
  [
    "Outside the apartment",
    "street.jpg",
    1774,
    461,
    `15|58|Entrance|The front door has steps and a handrail.|Is there another entrance?|The side entrance has a ramp. It adds two minutes.|walk
36|82|Sidewalk|A puddle covers much of the walkway.|How do you pass here when it rains?|We double back to the side gate. I won’t take him into the road.|walk
50|36|Bus shelter|The covered stop sits on the apartment side of the road.|How useful is this bus?|It goes to the clinic but the direct bus stops at 4:40.|access
63|12|Walk signal|The crossing has a pedestrian signal.|How is the crossing with Mateo?|The light changes quickly. We wait for a fresh signal.|walk
71|87|Curb ramp|A textured ramp connects to the crosswalk.|What is the other end like?|There’s another ramp. The sidewalk past it is narrow.|walk
78|43|Truck|A truck travels past the homes.|How busy is this road?|Delivery traffic picks up before school. We don’t know what the air is like.|traffic
91|75|Crosswalk|The marked crossing spans several traffic lanes.|Which way do you prefer?|The longer route along Cedar avoids this road.|walk`,
  ],
  [
    "Juniper Park",
    "park.jpg",
    1774,
    424,
    `16|67|Benches|Two seats stand beneath shade trees.|Who comes here with Mateo?|My sister likes sitting here while he plays.|support
42|83|Path|A large puddle spans the paved path.|What happens after a storm?|The path floods. We turn around if we can’t get through on pavement.|walk
50|40|Playground|The play structure connects to the path.|What does he enjoy here?|He meets friends from school here.|play
88|45|Goal|A soccer goal stands at the edge of the field.|What is the field like today?|The grass is soggy. He’d love a dry place to play.|play
66|69|Grass|Water stands in low spots on the grass.|What other places do you use?|Cedar Park has a covered play court and a paved approach.|play
29|20|Trees|Trees shade the path.|What helps in hotter months?|We choose the shaded route and check air quality before heading out.|support`,
  ],
  [
    "Neighborhood",
    "../public-health/map.jpg",
    1672,
    941,
    `15|22|Medical center|The children’s clinic is on the hospital campus.|What would help you make a visit?|An evening appointment would help. I’ve missed work for the last two visits.|care
17|78|Pharmacy|A pharmacy is in the shopping plaza.|Could someone help with pickups?|My sister could sometimes help if I arrange it. I’d like to ask about delivery.|access
74|45|School|A school and playing field are east of the apartments.|How can the school help?|The nurse offered to meet after pickup if I agree.|support
78|21|Freight corridor|Warehouses and a freeway are close to homes.|What do you know about air quality here?|We don’t have a local monitor. I’d like to know where to check the forecast.|traffic
85|71|Community hall|A neighborhood group meets beside the church.|Who do you trust for advice?|Rosa runs a family group here. I’d talk to her about tenant options privately.|support
22|51|Apartment complex|Several buildings share a courtyard.|What should we keep private?|Please don’t identify my building at a community meeting.|support`,
  ],
].map(([name, url, w, h, raw], i) => ({
  name,
  url,
  w,
  h,
  objects: raw.split("\n").map((row, j) => {
    const [x, y, title, obs, q, a, tag] = row.split("|");
    return { id: i + "-" + j, i, x: +x, y: +y, title, obs, q, a, tag };
  }),
}));

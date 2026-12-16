import type { CalculatorArticleSection } from "@/components/calculator-page";

export const petPageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The pet age calculator gives an approximate human-age comparison for a dog or cat. It asks for the pet type and an age in whole years plus months. For dogs, it also asks for small, medium, or large size because the supplied age-equivalence pattern uses different later-year increments for those size groups. Cats use their own staged pattern and do not need a size selection.",
      "This page follows the AVMA-style guidance specified for the calculator: the first year corresponds to about 15 human years, the second year adds about 9, and later years use a size-based estimate for dogs or about 4 per year for cats. The number is phrased as “about X human years (estimate)” because it is not an exact biological conversion.",
      "Breed, health, individual development, and life history vary. A single formula cannot represent every animal or determine its medical needs. The result is a general comparison only, not veterinary advice, diagnosis, or a recommendation about treatment. For questions about an individual pet's health, care, or life stage, speak with a veterinarian who can assess that animal.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "A staged estimate is more informative than multiplying every pet year by seven. The first two years use separate increments, and later dog years account for the selected size group. The calculator makes those assumptions visible so users can understand why a five-year-old medium dog is estimated differently from a five-year-old cat or a large dog.",
      "The input accepts months as well as years, allowing an age such as three years and six months rather than forcing the user to round to a birthday. For partial stages, the calculator interpolates the supplied annual increment proportionally across the entered months. The display rounds to a whole-number comparison and labels it approximate, avoiding a misleading impression of precision.",
      "The size control is shown only when Dog is selected. That keeps the cat calculation uncluttered and avoids implying that the supplied formula uses cat size. If the pet type or dog size changes after a result appears, the output recalculates immediately using the current inputs.",
      "The result repeats pet type, years, months, and dog size when relevant. This makes the selected assumptions easy to review if the estimate is discussed with family or used as a simple educational comparison. It also helps catch a wrong selection, such as leaving the pet type on Dog when the animal is a cat.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Choose Dog or Cat in the pet-type menu. If Dog is selected, choose Small, Medium, or Large. These are broad categories for this estimate, not a breed-specific classification system. When unsure which dog-size category fits, use an appropriate source for the animal or treat the result as a rough illustration rather than a precise answer.",
      "Enter the pet's age in the years field and the additional months in the months field. Years must be a whole non-negative number. Months must be a whole number from zero through eleven. Together they describe one age, so twelve months should be entered as one year and zero months rather than as twelve months.",
      "Select Estimate Pet Age. The result reports the rounded human-age comparison and repeats the values used. A zero total age, incomplete number, negative value, or month value outside the allowed range triggers a clear correction message. The calculator removes a stale result when inputs are invalid instead of leaving a previous estimate visible.",
      "After a valid result appears, changing the pet type, dog size, years, or months recalculates the result immediately. For example, switching a five-year-old dog from Medium to Large updates the later-year portion while preserving the first two stages. Switching to Cat hides the dog-size control and applies the cat rule.",
      "If you are seeking a health assessment, do not use this number to make decisions about medication, nutrition, exercise, or treatment. Human-age comparison is not a clinical measure. Bring the pet's actual age and health history to a veterinarian, who can account for species, breed, condition, and other relevant information.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "The calculator converts years and months into total months, then applies the staged pattern. Up to the first twelve months, it scales the first-year estimate of 15 human years across that interval. From month 12 through month 24, it starts at 15 and proportionally adds the second-year increment of 9. The formula therefore returns 24 at the end of the second year.",
      "After 24 months, each additional pet year uses the selected annual factor. For a small dog the supplied factor is 5; for a medium dog it is 6; for a large dog it is 7. A cat uses 4 for each later year. Any extra months after the second year contribute the corresponding fraction of that later-year factor.",
      "In compact form, for total age in months m: if m is at most 12, estimate 15 × m / 12; if m is between 12 and 24, estimate 15 + 9 × (m − 12) / 12; after 24 months, estimate 24 + later-year factor × (m − 24) / 12. The visible result rounds this estimate to a whole human-year number.",
      "This formula is an age-equivalence pattern, not a biological clock. Rounding is for a readable “about” result. It does not imply that development changes in perfectly linear steps each month or that a pet's organs, behavior, or health correspond exactly to a human age.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "For the first year, use about 15 human years. For the second, add about 9, reaching about 24 by two pet years. For each later year, add about 5 for a small dog, 6 for a medium dog, 7 for a large dog, or 4 for a cat. For entered months, the calculator prorates the current stage's increment.",
      "A five-year-old medium dog has two initial stages totaling 24, followed by three years at about 6 each. That gives 24 + 18 = 42, so the result reads about 42 human years (estimate). A five-year-old cat uses 24 + three groups of 4, producing about 36 human years.",
      "Do not replace this staged method with a universal seven-times multiplier. A fixed multiplication ignores the first two-year pattern and the dog-size choice required here. The page shows the exact assumed increments so a user can follow the calculation instead of relying on an unexplained number.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "For a medium dog aged five years and zero months, the first year contributes 15, the second adds 9, and the next three years add 6 each. The total is 42. The displayed wording is about 42 human years (estimate), not an assertion that the dog has the same biology as a 42-year-old person.",
      "For a cat aged five years, the first two years again total 24. Three additional cat years at about 4 each add 12, producing an estimate of 36. This is the required cat example and uses the cat-specific later-year factor rather than a dog-size selection.",
      "At two years and six months, the calculator begins with 24 and adds half of the later-year factor. A medium dog therefore estimates 27 human years at that entered age; a cat estimates 26. The partial-year treatment is a proportional illustration so month input has a consistent effect; it is not a claim that every animal develops linearly.",
      "At one year and six months, the first stage contributes 15 and six months of the second stage contribute half of 9, or 4.5, for an unrounded estimate of 19.5. The result rounds to a whole number for readability and retains the word “about.” This example explains why fractional stages may be rounded in the displayed result.",
      "If the age fields contain zero years and zero months, the calculator asks for an age greater than zero. An entered age of zero does not create an adult-equivalent result. Enter at least one month for a young pet, or consult a veterinarian for guidance about a very young animal.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "Automated tests cover the requested medium-dog and cat cases at five years: 42 and 36 human-equivalent years respectively. Additional tests confirm that small and large dog selections change only the later-year factor, and that zero age or an invalid month count produces a friendly error.",
      "The arithmetic is deterministic for the chosen inputs. The underlying estimate retains its fractional value until the interface rounds the visible result. Years and months are validated as whole values and months must be between zero and eleven. Invalid inputs clear the existing result so a previous number cannot be mistaken for an answer to new entries.",
      "The limiting factor is the model, not the arithmetic. A formula cannot encode every breed, size transition, health condition, or individual aging pattern. The phrase “about” and the explicit estimate label communicate uncertainty; they should remain attached if the value is repeated elsewhere.",
      "The calculator does not validate the pet's birth record or infer age from a physical examination. It uses only the age supplied by the user. If the animal's age is uncertain, share that uncertainty with a veterinarian rather than treating this estimate as proof of age or health status.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "The dog size factor applies only after the two initial stages. Small dogs use about 5 human years per later pet year, medium dogs about 6, and large dogs about 7. The cat factor is about 4 for each later year. These values are the assumptions requested for this calculator and are displayed in the hero for quick reference.",
      "The calculator uses broad size labels and does not ask for breed, weight, body condition, or medical history. It therefore cannot refine an estimate for a particular dog. A user's chosen size is part of the estimate and appears in the input summary so the choice can be reviewed.",
      "Pet months are allowed from zero to eleven to keep the input normalized. Twelve additional months equal another full year and should be represented by increasing the years value. A month selection outside the range is rejected instead of silently converted, which prevents accidental differences in how the same age is entered.",
      "The result is rounded to a whole human-age number. Rounding makes the output easy to read, but the formula can produce fractional intermediate values for months. A result of “about 20” should not be read as a clinically exact age or a one-to-one measure of human development.",
      "The calculator provides no veterinary advice. It cannot evaluate symptoms, diagnose an illness, determine life expectancy, or recommend treatment. Use a veterinary professional for individual care. This page's purpose is limited to explaining a supplied age-equivalence estimate and its assumptions.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "The general online age calculator measures calendar time for a person. The pet age calculator uses an animal-specific staged comparison and should not be treated as a human calendar-age tool. The Korean, lunar, and chronological calculators also have their own defined meanings and should not be substituted for an estimate of animal development.",
      "The age difference calculator compares two birth dates, while the baby age calculator presents age in weeks and months with an optional due-date comparison. Those tools can help with other date questions but do not change the factors used on this pet page.",
      "The tree age calculator estimates a tree-age range from measured circumference, diameter, and a user-selected growth-factor band. It is a different kind of estimate with different assumptions. A pet's human-age comparison and a tree's diameter-based estimate are not comparable measures.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "A pet owner may use the result as a simple way to discuss an animal's age with someone unfamiliar with pet years. A student may use it to practice a piecewise formula. In either case, include the animal type, age, and dog size where relevant so the assumptions behind the estimate remain clear.",
      "The comparison can be a conversation starter about how aging patterns differ, but it should not determine a pet's needs. Decisions about food, exercise, screening, medication, or treatment require advice suited to the animal. A veterinarian can consider the individual pet in ways a short calculator cannot.",
      "If you share a result, keep its qualifier: “about” and “estimate.” Avoid presenting the result as an exact equivalent, a breed-wide guarantee, or a health status. The formula provides a rounded value from user-entered years and months, not a diagnosis.",
      "When the pet's age is unknown, the page cannot infer it. A veterinarian or animal-care professional may be able to discuss appropriate ways to estimate age from available records and an examination. This tool is intended only after a user has supplied an age to convert using the stated pattern.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "Use the online age calculator for a person's calendar age, or the chronological age calculator for total days, weeks, the next birthday, and birth weekday. Compare two people with the age difference calculator. Each uses calendar dates rather than the animal-age factors on this page.",
      "The baby age calculator reports age in weeks and months; the school age calculator compares age with a user-selected cutoff and minimum. The Korean age calculator compares two conventions, while the lunar age calculator provides separately labelled averages. These pages answer different questions and are linked from the site's homepage directory.",
      "For a tree circumference estimate, visit the tree age calculator and select a growth-factor band. For a pet estimate, stay on this page and enter dog or cat age. Related tools should be chosen by the quantity being estimated, and each result should be read with its own method and limitations.",
    ],
  },
] satisfies CalculatorArticleSection[];

export const treePageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The tree age calculator estimates an age range from a measured trunk circumference and a growth-factor band selected by the user. It converts the circumference to diameter in inches by dividing by pi, then multiplies that diameter by low and high example factors. The result is a range rather than a single certain age because species and growing conditions can vary substantially.",
      "Measure around the trunk at 1.4 metres above the ground, approximately 4.5 feet. This is the measurement height specified for this tool. Enter the circumference in centimetres or inches and choose the closest slow, medium, or fast example growth rate. The calculator shows the converted diameter, the selected example factor range, a midpoint estimate, and a low-to-high range.",
      "This circumference method is an estimate, not a tree-ring count or a field assessment. Trunk shape, measurement height, species, site conditions, and growth history can all affect the relationship between diameter and age. If an exact age matters for research, arboriculture, or management, use a method appropriate to the tree and consult a qualified professional.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "The calculator makes the geometry visible: circumference is converted to diameter using pi, and the diameter is expressed in inches before the growth factor is applied. Showing the intermediate diameter gives users a way to check the arithmetic and understand why the same circumference produces a different estimate when units change.",
      "A range communicates uncertainty more honestly than one exact-looking number. The slow, medium, and fast choices each have illustrative lower and upper factors. The interface displays both the factor range and the midpoint factor used for the central “about” estimate, so the estimate can be interpreted without guessing which assumptions were selected.",
      "Centimetres and inches are both supported. Users can enter a circumference in the unit they measured, then verify the exact unit shown in the result. Changing the unit, circumference, or growth category after calculation updates the result immediately, making it easier to compare assumptions without reloading the page.",
      "The tool explains the measurement height in the hero and repeats the inputs with the result. Those reminders help reduce common sources of confusion, such as measuring at a different height or treating a circumference value as a diameter. Clear input summaries make the estimate easier to review or reproduce.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Choose a measurement point on the trunk 1.4 metres above the ground. Measure around the trunk at that height to obtain circumference. Keep the tape level and snug without pressing it into the bark. If the tree leans or has an unusual trunk shape, the measurement may be less representative; record the method and consider professional advice for important work.",
      "Enter a positive circumference and choose whether the number is in centimetres or inches. For example, enter 100 and select cm if the measured loop is 100 centimetres. Do not enter a diameter in this field: the calculator performs the circumference-to-diameter conversion itself.",
      "Select a growth-factor band that is a reasonable example for the tree's species and context. Slow uses factors 2 to 3, Medium uses 4 to 5, and Fast uses 6 to 7. These are illustrative bands, not an authoritative species directory. If you have a factor from a trusted local source, choose the closest band and remember that this page still reports an estimate.",
      "Select Estimate Tree Age. The result shows the converted diameter in inches, the midpoint factor, a central age estimate, and a rounded low-to-high age range. It repeats circumference, unit, growth category, and factor assumptions. If the circumference is blank, zero, negative, or invalid, a friendly error appears and no result is shown.",
      "Once a result appears, changing any input recalculates it immediately. For instance, changing from centimetres to inches without changing the physical measurement requires converting the entered number as well; the unit selector describes the number currently in the field. Read and update both the value and unit together when correcting an entry.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "First convert circumference to inches. If the input is in centimetres, divide by 2.54 to obtain inches; if the input is already in inches, keep that value. Then calculate diameter in inches as circumference in inches divided by pi. The formula uses π because circumference equals π times diameter for a circle.",
      "The selected growth band supplies a low and high example factor. The calculator multiplies the diameter by the low factor to estimate the lower age bound and by the high factor to estimate the upper age bound. It uses the arithmetic midpoint of those factors for a central estimate. The visible bounds are rounded outward to whole years so the interval remains a range.",
      "In compact form: diameter inches = circumference inches ÷ π; central age estimate = diameter inches × midpoint growth factor; lower and upper estimates = diameter inches × lower or upper factor. For centimetres, circumference inches = circumference centimetres ÷ 2.54. Every output remains labelled as approximate.",
      "The calculation assumes that the selected factor band is appropriate enough for an illustration. It does not identify a tree species automatically, infer growth conditions, or adjust for competition, climate, water, soil, damage, pruning, or changes over time. The user-selected band is an assumption, not a measured biological constant.",
      "Rounding is used for communication. The diameter is displayed to one decimal place, the central age to a whole year, and the low/high estimates are rounded outward. Internal calculations retain greater precision before formatting. This makes the range understandable but does not make the measurement itself more exact.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "Measure around the trunk at 1.4 metres above the ground. Convert the circumference to inches if needed, divide by 3.14159 to estimate diameter, then multiply by a growth factor. For a range, repeat the multiplication using the low and high factors from the selected slow, medium, or fast band.",
      "For a circumference of 100 centimetres, the circumference is about 39.37 inches. Dividing by pi gives a diameter of about 12.5 inches. With the Medium band, the example midpoint factor is 4.5, so 12.5 times 4.5 is approximately 56 years. The calculator displays this as about 56 years (estimate).",
      "The same medium choice spans factors 4 to 5. Multiplying the more precise diameter by those endpoints gives an approximate range from 50 to 63 years after outward rounding. This range shows how much the chosen factor assumption matters; it does not claim that the actual tree is guaranteed to fall inside the interval.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "Enter 100 cm and choose Medium. The circumference converts to about 39.37 inches, and diameter is about 12.5 inches. The selected factor band is 4 to 5, with a midpoint of 4.5. The central result is about 56 years, while the displayed range is about 50 to 63 years. Every one of these values is an estimate from the entered measurement.",
      "If the same physical circumference is measured as approximately 39.37 inches, choose inches and enter that value. The calculator should produce essentially the same diameter and range as the 100 cm example, aside from small differences from rounding the converted input. Choosing inches but entering 100 would describe a different, much larger circumference.",
      "Choosing Slow for the same 100 cm input uses example factors 2 to 3 and midpoint 2.5. The central result is about 31 years, with a broader approximate interval based on those endpoints. Choosing Fast uses factors 6 to 7 and midpoint 6.5, giving a higher central estimate. This illustrates that the category is an important user-selected assumption.",
      "A zero circumference cannot describe a measured trunk size for this calculation, and a negative circumference is invalid. The calculator returns a friendly error rather than showing zero years or a negative age. A blank field also converts to zero internally and receives the same input correction.",
      "If a trunk divides, bulges, or has an irregular cross-section at the measurement point, a simple tape circumference may not capture a representative diameter. The arithmetic can still process the number, but the input may not describe the tree well. For consequential assessment, document the measurement method and seek species-appropriate guidance.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "Automated tests cover the requested 100 cm case: diameter of about 12.5 inches, a midpoint factor of 4.5, and a central estimate of about 56 years. They also verify the medium-band output range and reject zero, non-finite, and otherwise invalid circumference inputs. Unit tests check arithmetic, not tree biology.",
      "Unit conversion and geometry can be calculated consistently, but the selected growth factor is an illustrative input. Different species and growing environments can produce different rates and trunk forms. The calculator does not present the three bands as universal or exact species-specific facts; users must select the closest example and interpret the result cautiously.",
      "Measurement quality affects the estimate. A circumference taken at the wrong height, around a branch, on a sloped surface, or over an unusual trunk contour may not correspond to the intended measurement. The page specifies 1.4 metres and shows the entered value so the user can check it before relying on the range.",
      "An age estimate from circumference is not equivalent to counting annual rings. Tree-ring methods may require species knowledge, equipment, and interpretation, and even ring patterns can require specialist analysis. This tool neither sees rings nor measures the tree. It applies a simple formula to a user-provided circumference and factor band.",
      "The range is generated by multiplying the diameter by selected factor endpoints and rounding the lower and upper bounds outward. The interval communicates the selected range of assumptions; it is not a statistical confidence interval and carries no probability claim. Its purpose is to avoid presenting one arbitrary factor as certain.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "The tree-growth selector presents Slow with example factors 2 to 3, Medium with 4 to 5, and Fast with 6 to 7. Their midpoints are 2.5, 4.5, and 6.5. The ranges are included to make the estimate transparent and to let a user choose a broad category; they are illustrative and are not a replacement for a local species reference.",
      "A factor is applied to diameter in inches, as required by the formula on this page. If a source provides a factor in a different unit or under a different convention, it may not be compatible. Do not mix values from different methods without confirming their units and definitions.",
      "The measurement height is 1.4 metres above the ground. For consistency, keep the tape perpendicular to the trunk's axis and note irregularities. A tree on a slope, a multi-stem tree, or a trunk with a large deformity may require a specialized measurement protocol that this basic calculator does not model.",
      "The result names the central estimate and the range separately. The central value uses the midpoint factor and is rounded to a whole year. The lower bound is rounded down and the upper bound up. Diameter is shown in inches to one decimal place, while the input summary preserves the entered circumference and unit.",
      "No species is selected automatically. A user chooses a growth-rate category based on an example or their own trusted source. If that choice is uncertain, it is reasonable to compare more than one category to see how sensitive the estimate is, while remembering that the resulting numbers remain illustrations.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "The tree age calculator shares the site's general idea of turning a measured input into an understandable estimate, but it does not use a birthday or calendar-date engine. The online age and chronological age calculators work from dates. The tree page instead uses circumference, geometry, and a selected growth-factor band.",
      "The pet age calculator also produces an estimate, but it applies an animal-age pattern and asks for pet type, years, months, and sometimes dog size. Tree and pet results use different formulas and limitations; neither should be interpreted as an exact biological age assessment.",
      "The age difference calculator compares two people, while the school age calculator compares a birth date with a selected cutoff. These pages answer date questions rather than estimating tree size or growth. The More Calculators links let visitors reach related tools without confusing their units or assumptions.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "The estimate may help with informal learning, a preliminary comparison, or an explanation of how circumference can be converted to diameter and combined with a growth factor. The result shows the arithmetic inputs so a user can reproduce it with a calculator or compare it with another method.",
      "For a school exercise, students can calculate the 100 cm example, test a different circumference, or compare the slow, medium, and fast bands. This can illustrate unit conversion, the circle relationship between circumference and diameter, and how changing an assumed factor changes the result.",
      "For property, forestry, ecological, or heritage decisions, do not treat this estimate as a substitute for an arborist or field assessment. The method cannot evaluate structural risk, health, species, habitat, or preservation value. Consult a qualified professional and follow applicable local rules when decisions have practical consequences.",
      "If you record a result, keep the selected factor band and measurement unit with it. A rounded estimate without its assumptions can be misleading. The input summary and the range help preserve context, but they do not prove a tree's age or condition.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "Use the pet age calculator for a dog or cat human-age comparison, with the size-dependent dog pattern and a clear estimate label. The online age calculator and chronological age calculator provide human calendar-age results, while the age difference calculator compares two people's birth dates.",
      "The baby age calculator reports age in weeks and months and can compare a due date. The school age calculator checks age on an editable cutoff date and compares a user-selected minimum. The Korean and lunar age calculators present their own separate conventions and average-based estimates.",
      "All planned tools are linked from the homepage directory, and related calculators are linked here to avoid orphan pages. Choose the tree calculator when you have circumference and want a broad factor-based estimate. For a different question, use the page whose inputs and definitions match that question.",
    ],
  },
] satisfies CalculatorArticleSection[];

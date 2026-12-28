# Business logic: Apartments Dubrovnik Center website

| Field | Value |
|---|---|
| Generated | 2026-12-27 |
| Model | Claude (see the pull request session) |
| Test suite | 65 unit tests (Vitest), 21 end-to-end tests (Playwright) and a release-script test |
| Confidence ceiling | **High** (tests cover prices, form sending, pages and releases; much else rests on code alone) |

## Contents

1. [What This System Is](#what-this-system-is)
2. [Domain Map](#domain-map)
3. [APT — Apartments and Prices](#apt--apartments-and-prices)
4. [BOOK — Booking Enquiry](#book--booking-enquiry)
5. [SITE — Site-wide Behaviour](#site--site-wide-behaviour)
6. [GUIDE — Visitor Guide](#guide--visitor-guide)
7. [REL — Release to the Live Site](#rel--release-to-the-live-site)
8. [Cross-Domain Findings](#cross-domain-findings)
9. [Open Questions](#open-questions)
10. [Coverage](#coverage)
11. [Traceability Appendix](#traceability-appendix)

## What This System Is

A public website for a family's four holiday apartments in Dubrovnik. It shows each apartment, its photos and nightly prices, and gives guests information about the town and its surroundings. Visitors can send an enquiry in English or Croatian. It does not take bookings or payments and has no accounts or administration screens. Changes to content are made by changing the site's code.

## Domain Map

| Mnemonic | Domain | Rules |
|---|---|---|
| `APT` | Apartments and Prices | 11 |
| `BOOK` | Booking Enquiry | 14 |
| `SITE` | Site-wide Behaviour | 8 |
| `GUIDE` | Visitor Guide | 8 |
| `REL` | Release to the Live Site | 6 |

## APT — Apartments and Prices
                      
**APT-BR-001**                      
**Rule:** The website offers four apartments: Lavanda, Love & Hope, Old Port and Dubrovnik Center.                      
**Why (inferred):** Inferred: these are the family's lettings.                      
**Confidence:** High                      
**Status:** Active
                    
**APT-BR-002**                    
**Rule:** Each apartment has one price per night for each calendar month, shown in euros and marked as per night.                    
**Why (inferred):** Seasonal pricing.                    
**Confidence:** High                    
**Status:** Active
                  
**APT-BR-003**                  
**Rule:** Prices carry no year: the same monthly prices are shown every year until someone changes them.                  
**Why (inferred):** Inferred: the owners revise prices by hand.                  
**Confidence:** High                  
**Status:** Active
                
**APT-BR-004**                
**Rule:** Lavanda and Old Port charge the same: 90 € January to March and November to December, 100 € April, 150 € May, June, September and October, 170 € July and August.                
**Why (inferred):** Inferred: comparable flats in the same building.                
**Confidence:** High                
**Status:** Active
              
**APT-BR-005**              
**Rule:** Dubrovnik Center charges 80 €, 100 €, 135 € and 150 € for the same four periods.              
**Why (inferred):** Inferred: Old Town flat priced below the others.              
**Confidence:** High              
**Status:** Active
            
**APT-BR-006**            
**Rule:** Love & Hope charges 110 €, 140 €, 180 € and 200 € for the same four periods.            
**Why (inferred):** Inferred: the premium flat.            
**Confidence:** High            
**Status:** Active
          
**APT-BR-007**          
**Rule:** An apartment page previews the first six photos; opening one shows the whole set (Dubrovnik Center 17, Love & Hope 27, Old Port 11, Lavanda 10).          
**Why (inferred):** Inferred: keeps the page short.          
**Confidence:** High          
**Status:** Active
        
**APT-LH-001**        
**Rule:** The number of photos for each apartment is typed in by hand; a new photo is not shown until the number is raised.        
**Why (inferred):** Not a policy.        
**Confidence:** High        
**Status:** Active        
**Likely original problem:** A web page cannot list a folder of files by itself.        
**Workaround context:** Numbered file names must have no gaps.
      
**APT-BR-008**      
**Rule:** An apartment may carry an access warning (stairs, wheelchair access), which the visitor can dismiss.      
**Why (inferred):** Inferred: sets expectations before booking.      
**Confidence:** High      
**Status:** Active
    
**APT-BR-009**    
**Rule:** Each apartment lists its facilities; "No smoking" is highlighted in red.    
**Why (inferred):** Inferred: house rule made prominent.    
**Confidence:** High    
**Status:** Active
  
**APT-BR-010**  
**Rule:** Each apartment lists nearby places with their distance, in metres below 1,000 m and in kilometres with two decimals from 1,000 m.  
**Why (inferred):** Readability.  
**Confidence:** High  
**Status:** Active

## BOOK — Booking Enquiry
                            
**BOOK-BR-001**                            
**Rule:** The site takes enquiries only: it confirms no booking, checks no availability and takes no payment.                            
**Why (inferred):** Inferred: the owners arrange bookings by e-mail.                            
**Confidence:** High                            
**Status:** Active
                          
**BOOK-BR-002**                          
**Rule:** Name is required, 2 to 30 characters.                          
**Why (inferred):** Data quality.                          
**Confidence:** High                          
**Status:** Active
                        
**BOOK-BR-003**                        
**Rule:** A validly formed e-mail address is required.                        
**Why (inferred):** The owners must be able to reply.                        
**Confidence:** High                        
**Status:** Active
                      
**BOOK-BR-004**                      
**Rule:** A message is required, 2 to 500 characters.                      
**Why (inferred):** Data quality.                      
**Confidence:** High                      
**Status:** Active
                    
**BOOK-BR-005**                    
**Rule:** Subject, apartment and dates are optional.                    
**Why (inferred):** General questions are welcome.                    
**Confidence:** High                    
**Status:** Active
                  
**BOOK-BR-006**                  
**Rule:** Date fields appear only after an apartment is chosen.                  
**Why (inferred):** Dates mean nothing without an apartment.                  
**Confidence:** High                  
**Status:** Active
                
**BOOK-EC-001**                
**Rule:** Arrival and departure cannot be in the past, and departure must be a later day than arrival (at least one night).                
**Why (inferred):** Prices are per night. Decided by the owner on 2026-12-28.                
**Confidence:** High                
**Status:** Active
              
**BOOK-BR-007**              
**Rule:** Booking days are sent exactly as picked, as calendar days without a time.              
**Why (inferred):** A time-zone shift once sent the day before.              
**Confidence:** High              
**Status:** Active
            
**BOOK-BR-008**            
**Rule:** After a successful send the form is cleared and the visitor is told; after a failure the text is kept and the visitor is told.            
**Why (inferred):** Visitor must not lose their message or think it arrived.            
**Confidence:** High            
**Status:** Active
          
**BOOK-BR-009**          
**Rule:** While a message is being sent it cannot be sent again.          
**Why (inferred):** Prevents duplicates.          
**Confidence:** High          
**Status:** Active
        
**BOOK-LH-001**        
**Rule:** The form has a hidden field that people never see; the mail script, which is not in this repository, drops messages that fill it in.        
**Why (inferred):** Spam control.        
**Confidence:** Medium        
**Status:** Active        
**Likely original problem:** Automated spam.        
**Workaround context:** The dropping happens on the server and could not be checked.
      
**BOOK-LH-002**      
**Rule:** Field warnings appear only after the visitor pauses typing for under a second.      
**Why (inferred):** Avoids complaining mid-word.      
**Confidence:** Medium      
**Status:** Active      
**Likely original problem:** Messages flickering while typing.      
**Workaround context:** Tests rely on the delay.
    
**BOOK-BR-010**    
**Rule:** The apartment choices are Apartment Dubrovnik Center, Lavanda, Love & Hope and Old Port.    
**Why (inferred):** The four lettings.    
**Confidence:** High    
**Status:** Active
  
**BOOK-BR-011**  
**Rule:** The owners' e-mail address is also shown on the contact page as a second way to get in touch.  
**Why (inferred):** Fallback if the form fails.  
**Confidence:** High  
**Status:** Active

## SITE — Site-wide Behaviour
                
**SITE-BR-001**                
**Rule:** The site is offered in English and Croatian; English is the starting language.                
**Why (inferred):** Foreign guests are the main audience.                
**Confidence:** High                
**Status:** Active
              
**SITE-EC-001**              
**Rule:** The chosen language is not remembered after the page is reloaded.              
**Why (inferred):** Inferred: never built.              
**Confidence:** High              
**Status:** Active
            
**SITE-BR-002**            
**Rule:** The menu offers Home, Croatia facts, Dubrovnik facts, Location, Surroundings and Contact us.            
**Why (inferred):** Main visitor needs.            
**Confidence:** High            
**Status:** Active
          
**SITE-LH-001**          
**Rule:** About Us and Apartment Policy are kept out of the menu but can still be opened by address; the policy page has only a title.          
**Why (inferred):** Inferred: unfinished pages awaiting text.          
**Confidence:** High          
**Status:** Active          
**Likely original problem:** Content never written.          
**Workaround context:** The owners plan to add the text later.
        
**SITE-LH-002**        
**Rule:** The About Us page asks the server for content and cards that do not exist, so it shows errors and no text.        
**Why (inferred):** Not a policy.        
**Confidence:** Medium        
**Status:** Active        
**Likely original problem:** An earlier design with a content server.        
**Workaround context:** Remove or replace with fixed text when the page is written.
      
**SITE-BR-003**      
**Rule:** Unknown addresses, including unknown apartment or excursion names, show the "4-Oh-4" page.      
**Why (inferred):** Clear dead ends.      
**Confidence:** High      
**Status:** Active
    
**SITE-BR-004**    
**Rule:** The address for "apartments" without a name leads to the home page.    
**Why (inferred):** There is no apartment list page.    
**Confidence:** High    
**Status:** Active
  
**SITE-BR-005**  
**Rule:** The footer shows the current year and the live version of the website.  
**Why (inferred):** Lets the owners check which release is live.  
**Confidence:** High  
**Status:** Active

## GUIDE — Visitor Guide
                
**GUIDE-BR-001**                
**Rule:** Eight excursions are presented as cards, each opening an article: Lokrum, Cavtat, Pelješac, Mljet, Korčula, Elaphiti, Konavle and Mostar.                
**Why (inferred):** Helps guests plan and promotes the area.                
**Confidence:** High                
**Status:** Active
              
**GUIDE-BR-002**              
**Rule:** The location page maps the four apartments; choosing a marker shows name and address for four seconds.              
**Why (inferred):** Orientation.              
**Confidence:** High              
**Status:** Active
            
**GUIDE-EC-001**            
**Rule:** Lavanda and Old Port share an address and almost the same map point, so one marker hides the other.            
**Why (inferred):** Inferred: same building.            
**Confidence:** Medium            
**Status:** Active
          
**GUIDE-BR-003**          
**Rule:** Weather and visitor charts are drawn by an outside chart service and redrawn when the language or window size changes.          
**Why (inferred):** Readable in both languages and on phones.          
**Confidence:** High          
**Status:** Active
        
**GUIDE-BR-004**        
**Rule:** Interesting facts start on a random one and move on every eight seconds.        
**Why (inferred):** Keeps the page lively.        
**Confidence:** High        
**Status:** Active
      
**GUIDE-LH-001**      
**Rule:** Swiping works as a carousel: a swipe to the right goes to the next item, or the first after the last; to the left goes to the previous, or the last before the first (facts and photos).      
**Why (inferred):** Decided by the owner on 2026-12-28.      
**Confidence:** High      
**Status:** Active      
**Likely original problem:** None; this is intended.      
**Workaround context:** None.
    
**GUIDE-BR-005**    
**Rule:** Croatia facts state that the euro is the official currency and give visa advice; Covid-19 advice is no longer shown.    
**Why (inferred):** Keep legal information current.    
**Confidence:** High    
**Status:** Active
  
**GUIDE-LH-002**  
**Rule:** The "busiest months" and "useful words" sections are switched off and show nothing.  
**Why (inferred):** Not a policy.  
**Confidence:** High  
**Status:** Active  
**Likely original problem:** Their data source was never built.  
**Workaround context:** Delete or supply content.

## REL — Release to the Live Site
            
**REL-BR-001**            
**Rule:** Every accepted change to the main line is tested and built; only changes marked as a feature, fix, speed improvement, upgrade or dependency update create a new release.            
**Why (inferred):** Documentation changes need not republish.            
**Confidence:** High            
**Status:** Active
          
**REL-BR-002**          
**Rule:** The hosting server fetches the newest release itself every five minutes; the build service holds no key to the server.          
**Why (inferred):** Limits the damage if the build service is compromised.          
**Confidence:** High          
**Status:** Active
        
**REL-BR-003**        
**Rule:** A release is refused whole if it contains anything other than ordinary website files; the live site is left unchanged.        
**Why (inferred):** Safety.        
**Confidence:** High        
**Status:** Active
      
**REL-BR-004**      
**Rule:** The mail script and server settings are never touched by a release.      
**Why (inferred):** They hold private settings.      
**Confidence:** High      
**Status:** Active
    
**REL-BR-005**    
**Rule:** Marking an older release as latest rolls the site back to it.    
**Why (inferred):** Quick recovery.    
**Confidence:** High    
**Status:** Active
  
**REL-BR-006**  
**Rule:** A rejected release is reported at most once an hour.  
**Why (inferred):** Avoids a flood of e-mails.  
**Confidence:** High  
**Status:** Active

## Cross-Domain Findings

| Finding | Domains | Suggested action |
|---|---|---|
| The enquiry form collects name, e-mail and message, but the site has no privacy notice and the policy page is empty. EU data protection law applies. | BOOK, SITE | Publish a short privacy notice. |
| Apartment names, addresses and the apartment list are typed separately in the price list, galleries, map, enquiry form and apartment pages. The fourth flat is "Dubrovnik Center" in one place and "Apartment Dubrovnik Center" in others. | APT, BOOK, GUIDE | Keep one list. |
| Several server requests remain for content that no server provides. | SITE, GUIDE | Remove them. |

## Open Questions

| # | Question | Domain | Priority |
|---|---|---|---|
| OQ-2 | Who is responsible for guests' data, and how long are enquiries kept? | BOOK | High |
| OQ-3 | Do the nightly prices include taxes and cleaning? | APT | Medium |
| OQ-4 | Are the access warnings complete for all four apartments? | APT | Medium |

## Coverage

| Path | Coverage | Reason if not full |
|---|---|---|
| `src/app/shared/` | Sampled | Styling and small display parts not read |
| `src/app/pages/` | Sampled | Long guide, article and distance texts not checked for accuracy |
| `scripts/`, `.github/workflows/` | Full | |
| `src/styles/`, `src/assets/` | Skipped | Presentation and images |
| Mail script and server settings | Skipped | Not in this repository |

| Domain | Tests | DB layer | App code | Config |
|---|---|---|---|---|
| APT | Mined | None | Mined | Not applicable |
| BOOK | Mined | None | Mined | Not applicable |
| SITE | Mined | None | Mined | Mined |
| GUIDE | Mined | None | Sampled | Not applicable |
| REL | Mined | None | Mined | Mined |

## Traceability Appendix

| Rule ID | File(s) | Key lines / evidence |
|---|---|---|
| APT-BR-001 | `src/app/pages/apartments/apartment-details/apartments.data.ts`, `src/app/app.spec.ts` | apartment records |
| APT-BR-002 | `src/app/shared/pricelist/pricelist.component.ts`, `src/app/shared/pricelist/pricelist.component.html`, `src/app/app.spec.ts` | price tests |
| APT-BR-003 | `src/app/shared/pricelist/pricelist.component.ts` | fixed table |
| APT-BR-004 | `src/app/shared/pricelist/pricelist.component.ts`, `src/app/app.spec.ts` | price tests |
| APT-BR-005 | `src/app/shared/pricelist/pricelist.component.ts`, `src/app/app.spec.ts` | price tests |
| APT-BR-006 | `src/app/shared/pricelist/pricelist.component.ts`, `src/app/app.spec.ts` | price tests |
| APT-BR-007 | `src/app/shared/image-gallery/components/gallery-list/gallery-list.component.ts`, `src/app/shared/image-gallery/components/gallery-list/gallery-list.component.html`, `src/app/app.spec.ts` | last-photo test |
| APT-LH-001 | `src/app/shared/image-gallery/components/gallery-list/gallery-list.component.ts` | fixed counts |
| APT-BR-008 | `src/app/pages/apartments/apartment-details/apartments.data.ts`, `src/app/pages/apartments/apartment.component.html` | note field |
| APT-BR-009 | `src/app/pages/apartments/apartment-details/apartments.data.ts`, `src/app/pages/apartments/apartment.component.html` | facility list |
| APT-BR-010 | `src/app/pages/apartments/apartment-details/nearby-places.data.ts`, `src/app/shared/distance.pipe.ts` | distance formatting |
| BOOK-BR-001 | `src/app/shared/contact-form/contact-form.component.ts` | only action is sending a message |
| BOOK-BR-002 | `src/app/shared/contact-form/contact-form.component.ts` | validators |
| BOOK-BR-003 | `src/app/shared/contact-form/contact-form.component.ts`, `src/app/app.spec.ts` | invalid e-mail test |
| BOOK-BR-004 | `src/app/shared/contact-form/contact-form.component.ts` | validators |
| BOOK-BR-005 | `src/app/shared/contact-form/contact-form.component.ts` | no validators |
| BOOK-BR-006 | `src/app/shared/contact-form/contact-form.component.html` | conditional fields |
| BOOK-EC-001 | `src/app/shared/contact-form/contact-form.component.ts`, `src/app/app.spec.ts` | departure tests |
| BOOK-BR-007 | `src/app/shared/contact-form/contact-form.component.ts`, `src/app/app.spec.ts` | booking-days test |
| BOOK-BR-008 | `src/app/shared/contact-form/contact-form.component.ts`, `src/app/app.spec.ts` | send and failure tests |
| BOOK-BR-009 | `src/app/shared/contact-form/contact-form.component.ts` | sending flag |
| BOOK-LH-001 | `src/app/shared/contact-form/contact-form.component.html` | comment in the form |
| BOOK-LH-002 | `src/app/shared/contact-form/contact-form.component.ts` | 800 ms delay |
| BOOK-BR-010 | `src/app/shared/contact-form/contact-form.component.ts` | fixed list |
| BOOK-BR-011 | `src/app/pages/contact-us/contact-us.component.ts` | contact text |
| SITE-BR-001 | `src/app/shared/languages/languages.service.ts`, `src/app/app.spec.ts` | language tests |
| SITE-EC-001 | `src/app/shared/languages/languages.service.ts` | held in memory only |
| SITE-BR-002 | `src/app/shared/navigation/navigation-list.ts` | menu list |
| SITE-LH-001 | `src/app/shared/navigation/navigation-list.ts`, `src/app/shared/routes/route-definitions.ts`, `src/app/pages/apartments-policy/apartments-policy.component.ts` | commented-out menu entries |
| SITE-LH-002 | `src/app/pages/about-us/about-us.component.ts`, `src/app/shared/content-service/content.service.ts`, `src/app/shared/cards/cards.service.ts` | server requests |
| SITE-BR-003 | `src/app/shared/routes/route-definitions.ts`, `src/app/pages/apartments/apartment.component.ts`, `src/app/app.spec.ts` | not-found tests |
| SITE-BR-004 | `src/app/shared/routes/route-definitions.ts`, `src/app/app.spec.ts` | redirect test |
| SITE-BR-005 | `src/app/shared/footer/footer.component.ts`, `src/environments/version.ts`, `src/app/shared/footer/footer.spec.ts` | footer test |
| GUIDE-BR-001 | `src/app/pages/surroundings/things-to-do/things-to-do.content.ts`, `src/app/app.spec.ts` | article tests |
| GUIDE-BR-002 | `src/app/shared/google-maps/google-maps.component.ts` | marker list |
| GUIDE-EC-001 | `src/app/shared/google-maps/google-maps.component.ts` | coordinates |
| GUIDE-BR-003 | `src/app/shared/google-charts/localised-chart.ts`, `src/app/app.spec.ts` | chart redraw test |
| GUIDE-BR-004 | `src/app/pages/dubrovnik-facts/du-facts-interesting/du-facts-interesting.component.ts` | timer |
| GUIDE-LH-001 | `src/app/pages/dubrovnik-facts/du-facts-interesting/du-facts-interesting.component.ts`, `src/app/shared/image-gallery/components/gallery-image/gallery-image.component.ts`, `src/app/shared/swipe/swipe.directive.ts`, `src/app/app.spec.ts` | swipe and carousel tests |
| GUIDE-BR-005 | `src/app/pages/croatia-facts/croatia-facts-money/croatia-facts-money.component.ts`, `src/app/pages/croatia-facts/croatia-facts-visa/croatia-facts-visa.component.ts`, `src/app/app.spec.ts` | currency test |
| GUIDE-LH-002 | `src/app/pages/dubrovnik-facts/du-facts-busiest-months/du-facts-busiest-months.component.ts`, `src/app/pages/croatia-facts/croatia-facts-words/croatia-facts-words.component.ts` | commented-out loading |
| REL-BR-001 | `.github/workflows/ci.yml`, `.releaserc.json` | pipeline |
| REL-BR-002 | `scripts/server-fetch-release.sh`, `README.md` | server script |
| REL-BR-003 | `scripts/server-fetch-release.sh`, `scripts/server-fetch-release.test.sh` | rejection tests |
| REL-BR-004 | `scripts/server-fetch-release.sh`, `scripts/server-fetch-release.test.sh` | test |
| REL-BR-005 | `scripts/server-fetch-release.sh`, `scripts/server-fetch-release.test.sh` | roll-back test |
| REL-BR-006 | `scripts/server-fetch-release.sh` | rejection handling |

<!-- baseline: 2d0b642 -->

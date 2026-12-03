# Quick start (Hinglish, coding aana zaroori nahi)

## Step 1: Install (2 minute)
**Windows:** `INSTALL-Windows.bat` pe double-click karo. Jab puche, apna project folder drag karke us window me daalo aur Enter dabao.
**Mac / Linux:** Terminal kholo, `sh ` likho (space ke saath), `install-mac-linux.sh` ko window me drag karo, Enter dabao, phir project folder drag karke Enter dabao.
Node.js nahi hai? nodejs.org se "LTS" version download karke install karo, phir dobara try karo.

Folder khali chhod ke Enter dabaoge to ye **saare projects** ke liye install ho jayega.

Terminal se karna ho to: `node install.js --language hinglish`. Isse Claude Hinglish me jawab dega.

## Step 2: Claude Code restart karo, phir likho
```
/he-doctor
```
Ye simple bhasha me batayega ki sab sahi chal raha hai ya nahi.

## Step 3: Use karo
Bas batao kya chahiye:
```
/he meri website me contact form add karo
```
Claude pehle project dekhega, chhota plan banayega, chhote steps me kaam karega, apna kaam khud check karega, aur aakhir me **NEXT FOR YOU** dega (tumhare liye 1-3 simple steps).

## Jo commands tum sach me use karoge
| Ye likho | Kab |
|---|---|
| `/he <kya chahiye>` | Kuch bhi. Yahin se shuru karo |
| `/he-start <rough idea>` | Idea clear nahi hai. Claude 2-3 aasan sawal puchega, phir approve karne ke liye plan dikhayega |
| `/he-fix <error ya problem>` | Kuch toot gaya hai. Error paste karo |
| `/he-plan <kya chahiye>` | Pehle plan aur options dekhne hain. Kuch change nahi hota |
| `/he-explain <file ya error>` | Simple shabdo me samjhao |
| `/he-review` | Changes use karne se pehle check karo |
| `/he-auto <goal>` | Claude kai steps khud karega. Atak jaye ya kuch risky aaye to khud ruk jata hai |
| `/he-ship` | Publish karne wale ho. Ye check karta hai, khud publish nahi karta |
| `/he-pr` | Commit message aur PR description likhta hai (commit nahi karta) |
| `/he-humanize <text>` | Kisi bhi text ko natural, insaan jaisa bana deta hai |
| `/he-verify` | Project ke asli check commands dhundh ke save karta hai |
| `/he-learn` | Galti ka sabak save karta hai taaki dobara na ho |
| `/he-checkpoint` phir `/he-resume` | Kaam save karo, kal wahin se shuru karo |
| `/he-doctor` | Install sahi hai ya nahi |

## Ye tumhe kin cheezon se bachata hai
- Khatarnak commands (sab kuch delete, force-push, deploy) pehle tumse puchte hain.
- Password aur API key code files me likhne se block hoti hain.
- Claude "sab tests pass" tab hi bol sakta hai jab uske last change ke baad check sach me chala ho.
- Edit ke turant baad toota hua file pakda jata hai.
- Bade lockfile ya `node_modules` poora padhne se tokens waste nahi hote.

## Confirmation box aaye to
Ek line ka reason padho. Agar tumne wo kaam maanga tha to **Yes**. Nahi maanga tha to **No**. Pakka nahi ho to No bolo aur Claude se poochho "ye kyun chahiye?".

## Kitna strict ho, ye badlo
`.claude/human-engineer.json` kholo:
- `"profile": "beginner"`: simple shabd, sabse strict checks
- `"profile": "balanced"`: default
- `"profile": "pro"`: experienced developers ke liye chhote messages
- `"language": "hinglish"`: Claude ke reply Hinglish me

## Hatana ho to
`node install.js --uninstall`. Tumhari apni settings waise hi rahengi.

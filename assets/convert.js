$(function() {
  let reader = new FileReader();
  let $output = $("#output");
  let structureHash = {};

  // import structure.yml
  $("#input_structure_yaml").change(function(e) {
    let file = e.target.files[0];
    reader.readAsText(file);
    reader.onload = function() {
      let text = reader.result;
      structureHash = jsyaml.load(text);
    };
  });

  // import portfolio.yml
  $("#input_portfolio_yaml").change(function(e) {
    let file = e.target.files[0];
    reader.readAsText(file);
    reader.onload = function() {
      let text = reader.result;
      let hash = jsyaml.load(text);
      $output.append(createTag(hash));
    };
  });

  // create tags (return HTML tags)
  function createTag(phash, shash=structureHash, size=1) {
    let tags = '';
    let skeys = Object.keys(shash);
    let pkeys = Object.keys(phash);

    for (var s=0; s<skeys.length; s++) {
      tags += `<div class="${skeys[s]} block">`;
      if (shash[skeys[s]]["title"] !== undefined) tags += `<h${size}>${shash[skeys[s]]["title"]}</h${size}>`;
      if (phash[pkeys[s]] instanceof Array) {
        for (let pary of phash[pkeys[s]]) {
          tags += `
            <div class="ary">
              ${createTag(pary, shash[skeys[s]], size+1)}
            </div>`;
        }
      } else if (shash[skeys[s]] instanceof Object) {
        let nestedsKeys = Object.keys(shash[skeys[s]]);
        for (let nkey of nestedsKeys) {
          let pobj = phash[pkeys[s]][nkey];
          let sobj = shash[skeys[s]][nkey];

          if (pobj === undefined) {
            continue;
          } else if (pobj instanceof Array) {
            for (let obj of pobj) {
              tags += `
                <div class="ary">
                  ${createTag(obj, sobj, size+1)}
                </div>`;
            }
          } else if (pobj instanceof Object){
            tags += createTag(pobj, sobj, size+1);
         } else {
            tags += `
              <h${size+1}>${sobj}</h${size+1}>
              <p>${pobj}</p>
            `;
          }
        }
      } else {
        if (phash[pkeys[s]] !== undefined) {
          tags += `<h${size}>${shash[pkeys[s]]}</h${size}>`;
          tags += `<p>${phash[pkeys[s]]}</p>`;
        }
      }
      tags += '</div>';
    }

    return tags;
  }
});

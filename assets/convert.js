$(function() {
  let reader = new FileReader();
  let $output = $("#output");

  // import structure.yml
  $("#input_structure_yaml").change(function(e) {
    let file = e.target.files[0];
    reader.readAsText(file);
    reader.onload = function() {
      let text = reader.result;
      let hash = jsyaml.load(text);
      tags = createTags(hash);
      $output.append(tags);
    };
  });

  // import portfolio.yml
  $("#input_portfolio_yaml").change(function(e) {
    let file = e.target.files[0];
    reader.readAsText(file);
    reader.onload = function() {
      let text = reader.result;
      let hash = jsyaml.load(text);
      insertElement(hash);
    };
  });

  function createTags(hash, size=1) {
    var tags = '';
    var keys = Object.keys(hash);

    for (var i=0; i<keys.length; i++) {
      if (isObject(hash[keys[i]])) {
        tags += `<div class="${keys[i]}">`;
        tags += createTags(hash[keys[i]], size+1);
        tags += '</div>';
      } else {
        tags += `
          <div class="${keys[i]}">
            <h${size}>${hash[keys[i]]}</h${size}>
          </div>`;
      }
    }

    return tags;
  }

  function insertElement(hash, size=1) {
    var keys = Object.keys(hash);

    for (var i=0; i<keys.length; i++) {
      if (isObject(hash[keys[i]])) {
        insertElement(hash[keys[i]], size+1);
      } else {
        if ($(`.${keys[i]} h${size}`) == "") alert(`structure.ymlに${keys[i]}は存在しません`);

        var element = `<p>${hash[keys[i]]}</p>`;
        $(element).insertAfter(`.${keys[i]} h${size}`);
      }
    }
  }

  function isObject(obj) {
    return (obj instanceof Object && !(obj instanceof Array)) ? true : false;
  }
});

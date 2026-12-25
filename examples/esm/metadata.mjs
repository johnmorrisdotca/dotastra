import metadata from "@johnmorrisdotca/dotastra/metadata.json" with { type: "json" };
import unicode from "@johnmorrisdotca/dotastra/unicode.json" with { type: "json" };

console.log(metadata.families.join(", "), metadata.weights.length, metadata.characters);
console.log(metadata.files["Dotastra Nova"][700].woff2.path);
console.log(unicode.all.split(",")[0]);

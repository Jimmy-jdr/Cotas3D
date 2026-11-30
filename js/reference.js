// Medición del B-rep en las coordenadas de impresión originales, antes del giro global.
export function referenceParts(parts, oc, volumeOf) {
  return parts.map(({name,shape}) => {
    const explorer = new oc.TopExp_Explorer(shape.wrapped,oc.TopAbs_ShapeEnum.TopAbs_SOLID,oc.TopAbs_ShapeEnum.TopAbs_SHAPE);
    let solids = 0;
    try { while (explorer.More()) { solids++; explorer.Next(); } }
    finally { explorer.delete(); }
    const analyzer = new oc.BRepCheck_Analyzer(shape.wrapped,true,false);
    try {
      return {name, solids, valid:analyzer.IsValid(), volumeMm3:volumeOf(shape), boundsMm:shape.boundingBox.bounds};
    } finally { analyzer.delete(); }
  });
}

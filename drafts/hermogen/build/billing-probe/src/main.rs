use hermogen_core::{NoOpTraceSink, RasterImage, VectorizeConfig, VectorizeEngine, count_billing_nodes};

fn main() {
    let path = std::env::args().nth(1).expect("usage: billing-probe <image>");
    let rgba = image::ImageReader::open(&path).expect("open").decode().expect("decode").into_rgba8();
    let raster = RasterImage::new(rgba.width(), rgba.height(), rgba.into_raw()).expect("raster");
    let engine = VectorizeEngine::new();
    let mut sink = NoOpTraceSink;
    let result = engine.vectorize(&raster, &VectorizeConfig::default(), &mut sink).expect("vectorize");
    let billing = count_billing_nodes(&result.scene);
    let elements: Vec<_> = result
        .scene
        .elements
        .iter()
        .map(|e| serde_json::json!({ "kind": format!("{:?}", e.kind()), "billing_nodes": e.billing_node_count(), "ir_nodes": e.node_count() }))
        .collect();
    let out = serde_json::json!({ "billing": billing, "stats_total_nodes": result.stats.total_nodes, "elements": elements, "svg": result.svg });
    println!("{}", serde_json::to_string(&out).expect("json"));
}

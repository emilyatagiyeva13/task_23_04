import { FurnitureCategory, FurnitureProduct } from "@/types/productType";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {

    const product: FurnitureProduct[] = [
        {
            id: 1,
            title: "Modular Corner Sofa",
            price: 1299.99,
            description:
                "L-shaped sectional sofa with removable covers, perfect for large living rooms. Deep cushions and solid oak legs.",
            category: "sofa",
            image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
            rating: { rate: 4.7, count: 312 },
        },
        {
            id: 2,
            title: "Velvet Accent Chair",
            price: 449.0,
            description:
                "Mid-century modern armchair upholstered in soft velvet fabric. Solid walnut frame with tapered legs.",
            category: "chair",
            image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80",
            rating: { rate: 4.5, count: 187 },
        },
        {
            id: 3,
            title: "Marble Top Dining Table",
            price: 899.0,
            description:
                "Round dining table with genuine marble top and powder-coated steel base. Seats 4–6 comfortably.",
            category: "table",
            image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&q=80",
            rating: { rate: 4.6, count: 95 },
        },
        {
            id: 4,
            title: "King Platform Bed Frame",
            price: 749.0,
            description:
                "Minimalist platform bed with upholstered headboard and hidden storage drawers. No box spring needed.",
            category: "bed",
            image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80",
            rating: { rate: 4.8, count: 421 },
        },
        {
            id: 5,
            title: "Floating Wall Shelves Set",
            price: 189.99,
            description:
                "Set of 3 solid pine wood floating shelves with invisible mounting hardware. Each holds up to 30 kg.",
            category: "storage",
            image: "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=400&q=80",
            rating: { rate: 4.3, count: 256 },
        },
        {
            id: 6,
            title: "Arc Floor Lamp",
            price: 329.0,
            description:
                "Elegant arc lamp with brushed brass finish and linen drum shade. Adjustable height up to 190 cm.",
            category: "lighting",
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
            rating: { rate: 4.4, count: 143 },
        },
        {
            id: 7,
            title: "Standing Desk Electric",
            price: 699.0,
            description:
                "Height-adjustable electric standing desk with memory settings. Solid bamboo surface, 160x80 cm.",
            category: "desk",
            image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
            rating: { rate: 4.9, count: 534 },
        },
        {
            id: 8,
            title: "Loveseat Compact Sofa",
            price: 599.0,
            description:
                "Two-seater sofa ideal for small spaces. Linen upholstery with removable cushion covers.",
            category: "sofa",
            image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
            rating: { rate: 4.2, count: 89 },
        },
        {
            id: 9,
            title: "Rocking Chair Oak",
            price: 379.0,
            description:
                "Classic rocking chair crafted from solid oak. Ergonomic curved back support with woven seat.",
            category: "chair",
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
            rating: { rate: 4.6, count: 167 },
        },
        {
            id: 10,
            title: "Coffee Table Industrial",
            price: 349.0,
            description:
                "Industrial-style coffee table with reclaimed wood top and black iron frame. Lower shelf included.",
            category: "table",
            image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c5?w=400&q=80",
            rating: { rate: 4.5, count: 213 },
        },
        {
            id: 11,
            title: "Bunk Bed with Desk",
            price: 899.0,
            description:
                "Space-saving bunk bed with integrated study desk and shelving. Solid pine construction.",
            category: "bed",
            image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&q=80",
            rating: { rate: 4.7, count: 78 },
        },
        {
            id: 12,
            title: "Wardrobe 3-Door Sliding",
            price: 1199.0,
            description:
                "Spacious 3-door sliding wardrobe with mirror front. Includes hanging rails and adjustable shelves.",
            category: "storage",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
            rating: { rate: 4.4, count: 302 },
        },
        {
            id: 13,
            title: "Pendant Light Cluster",
            price: 219.0,
            description:
                "Cluster of 5 glass globe pendants on adjustable brass rods. Perfect over dining tables.",
            category: "lighting",
            image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&q=80",
            rating: { rate: 4.3, count: 98 },
        },
        {
            id: 14,
            title: "L-Shaped Corner Desk",
            price: 549.0,
            description:
                "Large L-shaped desk with hutch storage. Cable management grommets and keyboard tray included.",
            category: "desk",
            image: "https://images.unsplash.com/photo-1593642533144-3d62aa4783ec?w=400&q=80",
            rating: { rate: 4.5, count: 189 },
        },
        {
            id: 15,
            title: "Chesterfield 3-Seat Sofa",
            price: 1599.0,
            description:
                "Classic Chesterfield sofa with deep button tufting and rolled arms. Premium faux leather.",
            category: "sofa",
            image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80",
            rating: { rate: 4.8, count: 445 },
        },
        {
            id: 16,
            title: "Bar Stool Set of 2",
            price: 289.0,
            description:
                "Adjustable height bar stools with footrest and swivel seat. Upholstered in easy-clean PU leather.",
            category: "chair",
            image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80",
            rating: { rate: 4.1, count: 134 },
        },
        {
            id: 17,
            title: "Extendable Dining Table",
            price: 679.0,
            description:
                "Extendable dining table from 120 to 180 cm. Solid beech frame with white lacquered top.",
            category: "table",
            image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=400&q=80",
            rating: { rate: 4.6, count: 267 },
        },
        {
            id: 18,
            title: "Daybed with Trundle",
            price: 849.0,
            description:
                "Versatile daybed with pull-out trundle for extra guest sleeping. Solid pine, white finish.",
            category: "bed",
            image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80",
            rating: { rate: 4.4, count: 56 },
        },
        {
            id: 19,
            title: "Bookshelf 5-Tier",
            price: 229.0,
            description:
                "Modern 5-tier open bookshelf in natural walnut finish. Anti-tip wall strap included.",
            category: "storage",
            image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&q=80",
            rating: { rate: 4.7, count: 389 },
        },
        {
            id: 20,
            title: "Desk Lamp LED Adjustable",
            price: 89.0,
            description:
                "LED desk lamp with 5 brightness levels and 3 colour temperatures. USB charging port built in.",
            category: "lighting",
            image: "https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=400&q=80",
            rating: { rate: 4.5, count: 612 },
        },
    ];


    return new Response(JSON.stringify(product), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }  
    })

}
import Foundation

/// Safari needs a class here to load the extension. All the work is in block.css and block.js.
final class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        context.completeRequest(returningItems: nil)
    }
}
